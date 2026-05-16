---
title: >-
  v0.18.2: cold-start upgrade from schema v10 fails with "column source_id does
  not exist"
type: issue
slug: issue-375
createdAt: '2026-04-24T00:19:07Z'
number: 375
state: closed
labels: []
author: gopalpatel
assignees: []
comments: 1
created_at: '2026-04-24T00:19:07Z'
closed_at: '2026-05-10T03:35:04Z'
url: 'https://github.com/garrytan/gbrain/issues/375'
---
# v0.18.2: cold-start upgrade from schema v10 fails with "column source_id does not exist"

**State**: closed | **Labels**: none
**Author**: gopalpatel | **Comments**: 1

**What happened?**

Upgrading a PGLite brain from schema v10 (last healthy at v0.12.3) to v0.18.2
fails on the v0.13.0 migration orchestrator's Phase A:

```
=== Applying migration v0.13.0: Frontmatter becomes a graph ===
=== v0.13.0 — Frontmatter relationship indexing ===
column "source_id" does not exist
Migration v0.13.0 reported status=failed.
```

This is a new forward-reference bug that didn't exist in v0.14.x. It's
distinct from #238/#266 (which are also unresolved and block the same path —
see cross-references below).

**What did you expect?**

`gbrain apply-migrations --yes` to walk schema v10 → v24 cleanly, applying
each migration in order. The v0.18.2 changelog claims migration hardening
including atomic commit and integrity-window fixes — this gave high
confidence the orchestrator handled crash-resilience. However, for brains at
schema v10 (pre-v0.13), no migration release between v0.13.0 and v0.18.2
ships a working forward path: each release has a different forward-reference
or execPath failure inside `gbrain init --migrate-only`.

**Steps to reproduce**

Starting from a healthy v0.12.3 brain on PGLite:

1. `gbrain doctor` → `schema_version: Version 10 (latest: 10)`, health_score 80/100
2. Take a cold snapshot (`cp -r ~/.gbrain/brain.pglite ~/.gbrain/brain.pglite.bak`)
3. Stop any `gbrain sync --watch` service
4. In the source clone: `git fetch && git checkout 08b3698e90` (v0.18.2), `bun install`
5. `gbrain --version` → `gbrain 0.18.2`, `gbrain doctor` → `Version 10, latest is 24. Fix: gbrain apply-migrations --yes` (expected)
6. `gbrain apply-migrations --yes` — fails within 1 second with the error above
7. `gbrain doctor` confirms: brain still at schema v10, MINIONS HALF-INSTALLED flag set, all page data intact (2066 pages, embeddings 100%, graph 100%)

The orchestrator correctly rolls back atomically — no partial schema state
reaches disk. That part of v0.18.2 is working as designed.

**Environment**

- gbrain version: **0.18.2** (target), rolled back to **0.12.3** after failure
- OS: Ubuntu 25.10 on aarch64 (NVIDIA DGX Spark, Grace Blackwell)
- Bun: 1.3.12 (700fc117)
- Database: PGLite (embedded) — 2066 pages, schema v10, 447 MB
- Install path: source-linked (`git clone + bun link`), NOT `bun install -g`.
  This is the blessed path per `INSTALL_FOR_AGENTS.md`, so #218 is NOT
  triggered.

**`gbrain doctor --json` output (post-rollback, baseline v0.12.3 state)**

```json
{"schema_version":2,"status":"warnings","health_score":80,"checks":[{"name":"resolver_health","status":"warn","message":"10 issue(s): 0 error(s), 10 warning(s)","issues":[{"type":"mece_overlap","skill":"maintain, citation-fixer","action":"Add disambiguation rule in RESOLVER.md or narrow triggers in one skill's frontmatter"},{"type":"dry_violation","skill":"ingest","action":"Replace inlined rules with a reference to 'conventions/quality.md'"}]},{"name":"skill_conformance","status":"ok","message":"28/28 skills pass"},{"name":"connection","status":"ok","message":"Connected, 2066 pages"},{"name":"pgvector","status":"warn","message":"Could not check pgvector extension"},{"name":"rls","status":"warn","message":"Could not check RLS status"},{"name":"schema_version","status":"ok","message":"Version 10 (latest: 10)"},{"name":"embeddings","status":"ok","message":"100% coverage, 0 missing"},{"name":"graph_coverage","status":"ok","message":"Entity link coverage 100%, timeline 100%"},{"name":"jsonb_integrity","status":"warn","message":"Could not check JSONB integrity"},{"name":"markdown_body_completeness","status":"ok","message":"Skipped (raw_data unavailable)"}]}
```

(Skill-coverage warnings trimmed for brevity; they're orthogonal to the
migration bug.)

**Diagnosis**

`gbrain apply-migrations` invokes the v0.13.0 orchestrator, whose Phase A
(`phaseASchema`) shells out to `gbrain init --migrate-only`. That command
walks `src/core/migrate.ts`'s full MIGRATIONS array from v11 through v24 in
one pass. Migration 21 (`pages_source_id_composite_unique`) is where
`source_id` references originate — but the error fires in Phase A before
migration 21 gets a chance to ADD COLUMN it. This suggests one of:

1. An engine-init schema probe (in connect / initSchema / first query)
   queries `pages.source_id` before migrations run
2. An earlier migration in the chain (v11-v20) references `source_id` via
   a trigger, function, or view definition that fails to parse when the
   column doesn't yet exist
3. `schema-embedded.ts` (auto-generated from `src/schema.sql`) applies the
   current-schema DDL on init — which includes `source_id` — but the
   migration chain hasn't caught the brain up to current yet, creating a
   chicken-and-egg

I can't pinpoint which without instrumentation on our end. Happy to run a
patched binary that logs each migration step's start/end, or a version
bumped to emit the offending SQL, if that'd help narrow it.

**Cross-references (also currently blocking the v0.12.x → v0.18.2 path)**

- #238 / #240 / #242 / PR #277 — `process.execPath` in `v0_13_0.ts` Phase B + C resolves to `bun` binary on source-linked installs, breaking `extract` and `call` subprocess calls. Still open. Fixed in master's `v0_13_0.ts` (uses PATH-resolved `gbrain`), but that fix assumes Phase A completes first — Phase A is the blocker this issue documents.
- #266 — `v0.14.x initSchema fails with "column link_source does not exist"` on PGLite brains upgrading from schema v10. Same forward-reference pattern, different column. Still open.
- #271 — `bun install postinstall spawns parallel apply-migrations that races any in-flight migration run`. We hit this too during our upgrade attempts (each `bun install` re-triggered a wedged apply-migrations from a different cwd).

**Impact**

`bun install -g gbrain@latest` AND `git clone + bun link` both silently fail
to upgrade schema v10 brains end-to-end. Users with v0.12.x installs have no
documented forward path to v0.18.2. Options currently are:

1. Rebuild the brain from scratch (re-ingest vault, regenerate embeddings —
   cost: ~$1 OpenAI + 30 min + loss of any gbrain-internal history like
   minion_jobs). Most users will choose this once they realize.
2. Hold at v0.12.3 indefinitely, losing v0.17 dream/runCycle, v0.18 multi-
   source brains, v0.18.1 RLS hardening, v0.18.2 migration hardening.
3. Apply patches locally to the execPath + forward-reference bugs (3 files,
   non-trivial to verify, high risk of corrupting schema).

None of these is the documented upgrade path. A working v10 → latest
migration would unblock any user who adopted gbrain in the v0.11–v0.12 era.

**Willingness to help**

Happy to run a patched binary on this brain and report exact SQL output if
that helps narrow the offending step. Snapshot is preserved for repeat
experiments. Not an expert on the migration runner internals, so likely
can't land a PR myself without guidance on where the forward reference lives.


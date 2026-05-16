---
title: >-
  schema-embedded.ts: CREATE INDEX/TRIGGER references v27 columns that
  applyForwardReferenceBootstrap doesn't bootstrap
type: issue
slug: issue-561
createdAt: '2026-05-01T17:30:44Z'
number: 561
state: closed
labels: []
author: johnnieyoo
assignees: []
comments: 1
created_at: '2026-05-01T17:30:44Z'
closed_at: '2026-05-10T03:34:57Z'
url: 'https://github.com/garrytan/gbrain/issues/561'
---
# schema-embedded.ts: CREATE INDEX/TRIGGER references v27 columns that applyForwardReferenceBootstrap doesn't bootstrap

**State**: closed | **Labels**: none
**Author**: johnnieyoo | **Comments**: 1

## Symptoms

`gbrain init` (and any `bun install -g gbrain` upgrade-trigger) wedges Postgres brains that pre-date v0.21 when upgrading to v0.22+. The `initSchema()` transaction aborts with `column "search_vector" does not exist` (or one of `symbol_name_qualified`, `doc_comment`, `parent_symbol_path`). Once aborted, `runMigrations()` never gets to run v27, so the column never gets added — every subsequent `gbrain` invocation hits the same failure. Brains wedge mid-install (we've seen `MINIONS HALF-INSTALLED` on the autopilot job queue as the visible symptom).

## Affected versions

- **v0.18.0+** — original instance: `idx_pages_source_id` referencing pre-v18 `pages.source_id` (already fixed by introducing `applyForwardReferenceBootstrap()` — issues #366/#375/#378/#396).
- **v0.22.x → v0.25.0 (current master)** — regression: v27's `cathedral_ii_foundation` added `content_chunks.search_vector / symbol_name_qualified / doc_comment / parent_symbol_path`, plus four schema-blob references to those columns (`idx_chunks_search_vector`, `idx_chunks_symbol_qualified`, `update_chunk_search_vector` function, `chunk_search_vector_trigger`). None of those got added to `applyForwardReferenceBootstrap()` or `REQUIRED_BOOTSTRAP_COVERAGE`.

Postgres-only — PGLite side uses the hand-maintained `pglite-schema.ts` which doesn't include the v27 chunk-grain FTS indexes, so PGLite brains aren't bitten.

## Root cause

`PostgresEngine.initSchema()` runs `applyForwardReferenceBootstrap()` → `SCHEMA_SQL` → `runMigrations()` in that order. The bootstrap is the documented mechanism for adding columns the schema blob forward-references but old brains lack. v27 added new forward-references to `src/schema.sql` (lines 121, 122-123, 130-144 of master) but `applyForwardReferenceBootstrap()` in `src/core/postgres-engine.ts` was not extended to bootstrap them. The maintenance contract in the JSDoc + `test/schema-bootstrap-coverage.test.ts` was missed.

This is the same wedge class the bootstrap was designed to prevent (#239, #243, #266, #357, #366, #374, #375, #378, #395, #396 per the coverage test docstring) — just the next iteration.

## Repro

```bash
# On a pre-v0.21 Postgres brain (i.e., one that pre-dates content_chunks.search_vector):
ALTER TABLE content_chunks DROP COLUMN search_vector;
ALTER TABLE content_chunks DROP COLUMN symbol_name_qualified;
ALTER TABLE content_chunks DROP COLUMN doc_comment;
ALTER TABLE content_chunks DROP COLUMN parent_symbol_path;
UPDATE config SET value = '20' WHERE key = 'version';

# Then run any gbrain command that triggers initSchema:
gbrain status
# → ERROR: column "search_vector" does not exist
```

The wedge is identical for any cold brain whose schema dump version sits below v27.

## Workaround

[COS](https://github.com/yoloshii/...) (a downstream user) has been carrying a 100+ line bash post-install patch (`patch-gbrain-initschema.sh`) for ~2 weeks that sed-injects `ALTER TABLE content_chunks ADD COLUMN IF NOT EXISTS ...` into `schema-embedded.ts` before the offending `CREATE INDEX`. It's idempotent and works, but the same patch needs reapplying after every `bun install -g gbrain`. Not a sustainable answer.

## Fix (PR follows)

Extend `applyForwardReferenceBootstrap()` in `src/core/postgres-engine.ts` to probe for and add the four v27 columns when `content_chunks` exists but `search_vector` doesn't. Update `REQUIRED_BOOTSTRAP_COVERAGE` in `test/schema-bootstrap-coverage.test.ts` so future drift fails CI loudly. Extend `test/e2e/postgres-bootstrap.test.ts` to verify the v27 columns survive a pre-v27 → LATEST upgrade. PGLite path untouched (no forward-references on that side).

This is the structural fix the codebase already chose for the v0.18 case — just filling in the v27 entries that the cathedral_ii_foundation author missed.

PR coming next.

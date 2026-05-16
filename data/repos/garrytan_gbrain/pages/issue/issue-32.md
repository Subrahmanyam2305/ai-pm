---
title: Support PGLite with local file as DB
type: issue
slug: issue-32
createdAt: '2026-04-10T23:02:43Z'
number: 32
state: closed
labels: []
author: xinbenlv
assignees: []
comments: 2
created_at: '2026-04-10T23:02:43Z'
closed_at: '2026-04-18T00:15:01Z'
url: 'https://github.com/garrytan/gbrain/issues/32'
---
# Support PGLite with local file as DB

**State**: closed | **Labels**: none
**Author**: xinbenlv | **Comments**: 2

## Original Request

> enable config to use a local file with PGLite (which might require pgvector wasm compiled) so it can use PostgresSQL without Supabase or a local/hosted version of fullservice PostgresSQL?
>
> One of the main motivations is to enable running gbrain without requiring external dependency, further reducing adoption barrier — this fits most OpenClaw and Hermes Agent running environment.
>
> The issue subject should be confined to: "Support PGLite with local file as DB".
>
> Constraints / preferences:
> - PGlite should support every schema feature GBrain uses today, including HNSW indexes and current trigger behavior.
> - Socket-bridge mode is good enough.
> - If it makes implementation easier, embedded mode can disable multi-worker import at first.
> - Preferred on-disk representation: file path, but configurable.

## Agent's Two Cents (could be wrong)

> Everything below is the AI agent's best guess based on the current codebase.
> Take with a grain of salt — the original request above is the only thing that came from a human.

**Suggested priority: p2**

### Problem / Motivation

GBrain is currently framed around Supabase / external Postgres. A PGlite local-file mode would let users run GBrain without provisioning a separate database service.

That matters because it lowers setup friction, reduces external dependencies, and fits the environments where OpenClaw and Hermes Agent already tend to run.

### What We Checked

- `src/core/db.ts` and `src/core/postgres-engine.ts` currently use `postgres.js` against a normal Postgres connection URL.
- `src/schema.sql` relies on real Postgres features: `CREATE EXTENSION vector;`, `CREATE EXTENSION pg_trgm;`, `vector(1536)`, `::vector`, HNSW index creation, `tsvector`, triggers, and `plpgsql` functions.
- PGlite docs indicate support exists for **pgvector** and **pg_trgm** extensions.
- PGlite also has `@electric-sql/pglite-socket`, which can expose a PostgreSQL-compatible TCP server for existing clients.
- GBrain currently opens pooled / parallel connections during import (`src/commands/import.ts`), so embedded mode may need an intentional first-pass constraint there.
- No obvious duplicate issues were found via issue search for `pglite`, `sqlite`, `local file db`, and related terms.

### Proposed Solution

Add an **experimental PGlite engine/config mode** backed by a local persisted file path.

Initial implementation approach:

1. Start a persisted PGlite instance locally
2. Expose it via `pglite-socket`
3. Reuse the existing `postgres.js`-based engine as much as possible
4. If implementation is simpler that way, disable multi-worker import in embedded mode for the first version

This is the fastest path to getting a real working prototype without over-designing a brand-new engine too early.

### Dependencies & Potential Blockers

- PGlite must actually behave compatibly with the schema features GBrain uses.
- HNSW / vector index behavior still needs real end-to-end validation inside this repo, even if support is expected.
- `pglite-socket` concurrency semantics may differ from a full external Postgres deployment.
- Some schema assumptions (for example RLS / role behavior) may need conditional handling in embedded mode.
- WASM packaging / startup size may become annoying.

### How to Validate

- Create a persistent local PGlite-backed DB from a configured file path.
- Run schema init successfully against it.
- Import a small markdown corpus.
- Restart the process and prove the data persists.
- Run one keyword query and one vector query successfully.
- Confirm embedded mode works with the intended import constraints.

### Best Validation Path

1. Prototype with `@electric-sql/pglite` + `@electric-sql/pglite-socket`
2. Use a configurable local file path for persistence
3. Run: init → import → stats → query → restart → query again
4. If needed, force single-worker import in embedded mode during the first implementation

### Best Human Demo

A short terminal demo is enough:

- create/open local PGlite-backed brain from a file path
- import a tiny markdown repo
- run a query
- restart
- run the same query again to prove persistence

### Scope Estimate

large

### Key Files/Modules Likely Involved

- `src/core/db.ts`
- `src/core/postgres-engine.ts`
- `src/core/config.ts`
- `src/commands/init.ts`
- `src/commands/import.ts`
- `src/schema.sql`

### Architecture Diagram

```text
Current
-------
config -> postgres.js client -> external Postgres/Supabase
                                -> vector / pg_trgm / triggers / indexes

Proposed experimental path
--------------------------
config -> local PGlite file path
          -> PGlite runtime
             -> pglite-socket bridge
                -> existing postgres.js client
                   -> GBrain import/search/schema flow
```

### Rough Implementation Sketch

- Add config for a PGlite-backed local file path (configurable)
- Bootstrap PGlite with required extensions enabled
- Prototype compatibility through `pglite-socket`
- Detect/limit unsupported concurrency paths (for example force `--workers 1`)
- Add explicit `experimental` messaging in setup/docs
- Add persistence + smoke-test coverage

### Implementation Decisions from Requester

- Assume PGlite support is sufficient for the schema features GBrain needs, including HNSW indexes and current trigger behavior.
- Use socket-bridge mode as the default implementation strategy.
- It is acceptable to disable multi-worker import at first if that materially simplifies implementation.
- Prefer a file-path-based persisted DB representation, while keeping it configurable.

### Potential Risks or Gotchas

- This may still turn into a compatibility swamp despite looking straightforward.
- Performance may be materially worse than full Postgres for larger brains.
- Search/index behavior may differ enough that “works” is not the same as “good.”
- If the bridge path is flaky in practice, the project may still need a real engine abstraction later.

### Maintainer Ownership Recommendation

This is core-architecture work, not just setup polish. It affects persistence, connection semantics, indexing behavior, and validation strategy. Worth doing, but it should be treated as **experimental** until proven with real end-to-end runs.


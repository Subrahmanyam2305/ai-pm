---
title: >-
  Bootstrap gap: applyForwardReferenceBootstrap misses files.source_id +
  files.page_id (v0.18 forward-refs)
type: issue
slug: issue-974
createdAt: '2026-05-13T21:42:02Z'
number: 974
state: open
labels: []
author: colin477
assignees: []
comments: 0
created_at: '2026-05-13T21:42:02Z'
url: 'https://github.com/garrytan/gbrain/issues/974'
---
# Bootstrap gap: applyForwardReferenceBootstrap misses files.source_id + files.page_id (v0.18 forward-refs)

**State**: open | **Labels**: none
**Author**: colin477 | **Comments**: 0

## Problem

Migrating a pre-v0.18 brain (in my case, schema version 13 from gbrain v0.14.2) to v0.33.x fails during `init --migrate-only` with:

```
column "page_id" does not exist
```

The wedge fires inside `SCHEMA_SQL` apply, immediately after `idx_files_page` creation. `applyForwardReferenceBootstrap` covers most v0.13–v0.27 forward-references but doesn't pre-add the two columns `files` gained in v0.18.0 Step 7.

## Reproduction

Any brain at schema version <= ~v17 (no `files.source_id` / `files.page_id`) running `init --migrate-only` against `src/core/schema-embedded.ts` from v0.33.x will hit this. Confirmed today on v0.33.1.1 and v0.33.2.0 (same code path).

## Root cause

`applyForwardReferenceBootstrap` docstring in `src/core/postgres-engine.ts` lines 273–296 enumerates what it covers:

> - `sources` table + default seed (FK target of pages.source_id) — v0.18
> - `pages.source_id` column (indexed by `idx_pages_source_id`) — v0.18
> - `links.link_source` column (indexed by `idx_links_source`) — v0.13
> - `links.origin_page_id` column (indexed by `idx_links_origin`) — v0.13
> - `content_chunks.symbol_name` column ... — v0.19
> - ... etc

The two `files` columns added in the same v0.18.0 step as `pages.source_id` are missing:

- `files.source_id TEXT NOT NULL DEFAULT 'default' REFERENCES sources(id) ON DELETE CASCADE`
- `files.page_id INTEGER REFERENCES pages(id) ON DELETE SET NULL`

Both are forward-referenced by unguarded `CREATE INDEX` statements in `src/core/schema-embedded.ts:493-494`:

```sql
CREATE INDEX IF NOT EXISTS idx_files_page_id ON files(page_id);
CREATE INDEX IF NOT EXISTS idx_files_source_id ON files(source_id);
```

`CREATE INDEX IF NOT EXISTS` checks for the index name, not the column — so it tries to index a column that doesn't exist yet on old brains.

## Fix sketch

Three additions to `applyForwardReferenceBootstrap` (mirror in `PGLiteEngine` per the existing pattern):

1. Probe existence:
   ```ts
   files_exists, files_source_id_exists, files_page_id_exists
   ```
2. Backfill conditionally:
   ```sql
   ALTER TABLE files ADD COLUMN IF NOT EXISTS source_id TEXT NOT NULL DEFAULT 'default'
     REFERENCES sources(id) ON DELETE CASCADE;
   ALTER TABLE files ADD COLUMN IF NOT EXISTS page_id INTEGER
     REFERENCES pages(id) ON DELETE SET NULL;
   ```
3. Update the docstring + add coverage to `test/schema-bootstrap-coverage.test.ts` (PGLite) and `test/e2e/postgres-bootstrap.test.ts`.

Happy to send a PR if you'd like.

## Workaround (for anyone hitting this)

Apply the two ALTER TABLE statements manually before `init --migrate-only`. Migration runs from v13 → v57 (38 migrations on v0.33.1.1, +3 more on v0.33.2.0) succeed cleanly afterward.

## Environment

- gbrain: v0.14.2 → v0.33.2.0 (this hit both v0.33.1.1 and v0.33.2.0 the same way)
- DB: Supabase Postgres 17.6, 1,334 rows in `files` (all backfilled to source_id='default' on ALTER)
- Network: also hit dual-pool IPv6 ECONNREFUSED on derived direct URL; workaround was `GBRAIN_DISABLE_DIRECT_POOL=1` — separate issue, mentioning for completeness in case others land here looking for "v33 migration won't run."

Related context:
- `src/core/schema-embedded.ts:473-494` — files CREATE TABLE + unguarded index statements
- `src/core/postgres-engine.ts:235-237` — bootstrap call site immediately before SCHEMA_SQL apply
- Comment at `src/core/schema-embedded.ts:467` calls out "v0.18.0 Step 7: files gains source_id + page_id"

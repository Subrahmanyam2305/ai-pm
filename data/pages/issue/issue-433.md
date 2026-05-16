---
title: >-
  Upgrade from pre-v0.18.0 PGLite brain fails: initSchema runs full schema SQL
  before incremental migrations, causing column-not-found errors
type: issue
slug: issue-433
createdAt: '2026-04-26T01:16:16Z'
number: 433
state: closed
labels: []
author: AlexBarba-x
assignees: []
comments: 2
created_at: '2026-04-26T01:16:16Z'
closed_at: '2026-05-10T03:35:02Z'
url: 'https://github.com/garrytan/gbrain/issues/433'
---
# Upgrade from pre-v0.18.0 PGLite brain fails: initSchema runs full schema SQL before incremental migrations, causing column-not-found errors

**State**: closed | **Labels**: none
**Author**: AlexBarba-x | **Comments**: 2

## Summary

Upgrading a PGLite brain from schema v13 (v0.14.x) to v0.21.0 fails during `gbrain init --migrate-only` with:

```
column "source_id" does not exist
```

(and subsequently `column "symbol_name" does not exist` if forced past the first error)

## Root Cause

`PGLiteEngine.initSchema()` runs the full `PGLITE_SCHEMA_SQL` **before** calling `runMigrations()`:

```typescript
async initSchema(): Promise<void> {
  await this.db.exec(PGLITE_SCHEMA_SQL);  // runs first
  const { applied } = await runMigrations(this);  // runs second
}
```

`PGLITE_SCHEMA_SQL` includes index creation statements that reference columns added by later incremental migrations:

- `CREATE INDEX IF NOT EXISTS idx_pages_source_id ON pages(source_id)` — but `source_id` is only added by migration v21
- `CREATE INDEX IF NOT EXISTS idx_chunks_symbol_name ON content_chunks(symbol_name)` — but `symbol_name` is only added by migration v26

Since `pages` and `content_chunks` already exist (via `CREATE TABLE IF NOT EXISTS`), the table creation is skipped — but the index creation tries to reference columns that don't exist yet in those tables.

## Reproduction

1. Have a PGLite brain at schema v13 (any brain created with v0.13.x–v0.14.x)
2. Upgrade gbrain to v0.21.0 via `git pull && bun install && bun link`
3. Run `gbrain init --migrate-only`
4. Error: `column "source_id" does not exist`

## Workaround Applied Manually

Manually seed the prerequisites before running `gbrain init --migrate-only`:

```typescript
// 1. Create sources table + seed default
await db.exec(`
  CREATE TABLE IF NOT EXISTS sources (
    id TEXT PRIMARY KEY, name TEXT NOT NULL UNIQUE, local_path TEXT,
    last_commit TEXT, last_sync_at TIMESTAMPTZ,
    config JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  );
  INSERT INTO sources (id, name, config)
  VALUES ('default', 'default', '{"federated": true}'::jsonb)
  ON CONFLICT (id) DO NOTHING;
`);

// 2. Add source_id to pages
await db.exec(`
  ALTER TABLE pages ADD COLUMN IF NOT EXISTS source_id TEXT
    NOT NULL DEFAULT 'default' REFERENCES sources(id) ON DELETE CASCADE;
  CREATE INDEX IF NOT EXISTS idx_pages_source_id ON pages(source_id);
  ALTER TABLE pages DROP CONSTRAINT IF EXISTS pages_slug_key;
  ALTER TABLE pages ADD CONSTRAINT pages_source_slug_key UNIQUE (source_id, slug);
`);

// 3. Add all content_chunks columns needed by v0.19.0-v0.21.0
await db.exec(`
  ALTER TABLE content_chunks ADD COLUMN IF NOT EXISTS language TEXT;
  ALTER TABLE content_chunks ADD COLUMN IF NOT EXISTS symbol_name TEXT;
  ALTER TABLE content_chunks ADD COLUMN IF NOT EXISTS symbol_type TEXT;
  ALTER TABLE content_chunks ADD COLUMN IF NOT EXISTS start_line INTEGER;
  ALTER TABLE content_chunks ADD COLUMN IF NOT EXISTS end_line INTEGER;
  ALTER TABLE content_chunks ADD COLUMN IF NOT EXISTS parent_symbol_path TEXT;
  ALTER TABLE content_chunks ADD COLUMN IF NOT EXISTS doc_comment TEXT;
  ALTER TABLE content_chunks ADD COLUMN IF NOT EXISTS symbol_name_qualified TEXT;
  ALTER TABLE content_chunks ADD COLUMN IF NOT EXISTS search_vector tsvector;
  ALTER TABLE sources ADD COLUMN IF NOT EXISTS chunker_version INTEGER;
`);
```

After this, `gbrain init --migrate-only` succeeds and all 13 migrations (v14→v29) apply cleanly.

## Suggested Fix

Split `initSchema()` so that index creation statements referencing columns added by incremental migrations run **after** `runMigrations()` completes — not before. Option 2 below seems cleanest:

1. Guard index creation with a column-existence check, OR
2. Defer post-migration indexes to run after `runMigrations()`, OR
3. Run incremental migrations before the full schema SQL executes

## Environment

- GBrain: v0.21.0 (upgraded from v0.14.0)
- Engine: PGLite (pglite@0.4.4)
- Brain: 618 pages, schema was at v13
- Platform: macOS arm64, Bun v1.3.12
- Result: all 13 migrations applied successfully after manual workaround; schema reached v29 cleanly

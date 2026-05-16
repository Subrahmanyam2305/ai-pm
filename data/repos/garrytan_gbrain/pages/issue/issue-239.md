---
title: >-
  v0.13.1 schema bootstrap fails on pre-v11 brains: CREATE INDEX
  idx_links_source on column not yet added
type: issue
slug: issue-239
createdAt: '2026-04-20T04:23:10Z'
number: 239
state: closed
labels: []
author: jsclancy137
assignees: []
comments: 2
created_at: '2026-04-20T04:23:10Z'
closed_at: '2026-05-10T03:35:13Z'
url: 'https://github.com/garrytan/gbrain/issues/239'
---
# v0.13.1 schema bootstrap fails on pre-v11 brains: CREATE INDEX idx_links_source on column not yet added

**State**: closed | **Labels**: none
**Author**: jsclancy137 | **Comments**: 2

Hit this on PGLite upgrading from schema v10 → v13. Reproduces 100% on any brain initialized before v0.13.

## Symptom

```
$ gbrain init
Setting up local brain with PGLite (no server needed)...
column "link_source" does not exist
```

## Cause

`PGLiteEngine.initSchema()` runs `PGLITE_SCHEMA_SQL` BEFORE `runMigrations(this)`. The schema SQL contains:

```sql
CREATE TABLE IF NOT EXISTS links (
  ...
  link_source    TEXT    CHECK (link_source IS NULL OR link_source IN ('markdown', 'frontmatter', 'manual')),
  ...
);

CREATE INDEX IF NOT EXISTS idx_links_source ON links(link_source);
```

On a fresh DB, the `CREATE TABLE IF NOT EXISTS` creates the table with `link_source`. Fine.

On a pre-v0.13 DB (schema v10), the table already exists WITHOUT `link_source`, so `CREATE TABLE IF NOT EXISTS` no-ops, leaving the table without the column. Then `CREATE INDEX IF NOT EXISTS idx_links_source ON links(link_source)` fails because the column doesn't exist yet.

The migration v11 (`links_provenance_columns`) that adds the column runs AFTER `initSchema()`, but `initSchema()` already crashed.

## Reproduce

1. Initialize a brain on gbrain ≤ 0.12.x
2. Upgrade to gbrain 0.13.0 or 0.13.1
3. `gbrain init` → fails

## Fix options

(a) Move `CREATE INDEX idx_links_source` (and any other v0.13-column-dependent indexes) out of `pglite-schema.ts` and into the migration v11 SQL.

(b) Run migrations BEFORE `PGLITE_SCHEMA_SQL` (re-orderable since the schema SQL is `IF NOT EXISTS` everywhere).

(c) Wrap the index creation in a `DO $$ BEGIN IF EXISTS (column) THEN CREATE INDEX ...; END IF; END $$;` guard.

I think (a) is cleanest — schema.ts should reflect the *fresh-install* shape; column additions and their indexes should live in their migration.

## Workaround

Wipe `~/.gbrain/brain.pglite` and re-import. Loses any in-DB-only state but rebuilds from the source vault.

## Env

- macOS 26.4.1 arm64
- gbrain 0.13.1 (latest master, commit 5fd9cd2)
- PGLite engine
- Node 25.6.0, Bun 1.3.12

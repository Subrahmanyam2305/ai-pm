---
title: 'gbrain init wedges on pre-v0.13 brains: column "link_source" does not exist'
type: issue
slug: issue-357
createdAt: '2026-04-23T13:45:01Z'
number: 357
state: closed
labels: []
author: SC-SoftwareHS
assignees: []
comments: 1
created_at: '2026-04-23T13:45:01Z'
closed_at: '2026-05-10T03:35:09Z'
url: 'https://github.com/garrytan/gbrain/issues/357'
---
# gbrain init wedges on pre-v0.13 brains: column "link_source" does not exist

**State**: closed | **Labels**: none
**Author**: SC-SoftwareHS | **Comments**: 1

## Summary

Running `gbrain init` against an existing `~/.gbrain/brain.pglite` that was created before v0.13 fails immediately with `column "link_source" does not exist`, and can never recover. Migration 11 never runs, so the column never gets added, and every subsequent `gbrain init` hits the same error. The only escape is `rm -rf ~/.gbrain/brain.pglite`, which loses all data.

## Reproduction

```bash
# On any install that created ~/.gbrain/brain.pglite before v0.13:
gbrain init
# →  Setting up local brain with PGLite (no server needed)...
# →  column "link_source" does not exist
```

Hit this today on a brain created in mid-April after upgrading to current master.

## Root cause

`initSchema()` in `src/core/pglite-engine.ts:86` runs the full schema SQL **before** `runMigrations()`:

```ts
async initSchema(): Promise<void> {
  await this.db.exec(PGLITE_SCHEMA_SQL);
  const { applied } = await runMigrations(this);
}
```

Both `src/core/pglite-schema.ts:82-83` and `src/schema.sql:83-84` have these lines inside the schema SQL:

```sql
CREATE INDEX IF NOT EXISTS idx_links_source ON links(link_source);
CREATE INDEX IF NOT EXISTS idx_links_origin ON links(origin_page_id);
```

On a **fresh** install, the preceding `CREATE TABLE IF NOT EXISTS links (...)` includes those columns, so the indexes work. On an **upgrade** install, the `links` table already exists without `link_source` / `origin_page_id`, so `CREATE TABLE IF NOT EXISTS` no-ops, and then `CREATE INDEX IF NOT EXISTS` throws because the column doesn't exist. `initSchema()` bails, migrations never run.

Migration 11 (`links_provenance_columns`) already creates both indexes correctly — **after** it adds the columns — at `src/core/migrate.ts:360-361`. The lines in the schema files are redundant duplicates that happened to succeed on fresh installs.

## Proposed fix

Remove the two premature `CREATE INDEX` lines from both schema files and leave a comment pointing at migration 11. Fresh installs are unaffected because migration 11's `ALTER TABLE ... IF NOT EXISTS` + `CREATE INDEX ... IF NOT EXISTS` is a no-op on fresh tables but correctly sequenced on existing ones.

### Patch

```diff
diff --git a/src/core/pglite-schema.ts b/src/core/pglite-schema.ts
index 5f03b6a..656e097 100644
--- a/src/core/pglite-schema.ts
+++ b/src/core/pglite-schema.ts
@@ -79,8 +79,9 @@ CREATE TABLE IF NOT EXISTS links (
 
 CREATE INDEX IF NOT EXISTS idx_links_from ON links(from_page_id);
 CREATE INDEX IF NOT EXISTS idx_links_to ON links(to_page_id);
-CREATE INDEX IF NOT EXISTS idx_links_source ON links(link_source);
-CREATE INDEX IF NOT EXISTS idx_links_origin ON links(origin_page_id);
+-- idx_links_source and idx_links_origin are created by migration 11 after it
+-- adds the link_source and origin_page_id columns. Creating them here would
+-- fail on pre-v0.13 DBs during upgrade (table exists without the columns).
 
 -- ============================================================
 -- tags
diff --git a/src/schema.sql b/src/schema.sql
index 4cce2b3..2fa855f 100644
--- a/src/schema.sql
+++ b/src/schema.sql
@@ -80,8 +80,9 @@ CREATE TABLE IF NOT EXISTS links (
 
 CREATE INDEX IF NOT EXISTS idx_links_from ON links(from_page_id);
 CREATE INDEX IF NOT EXISTS idx_links_to ON links(to_page_id);
-CREATE INDEX IF NOT EXISTS idx_links_source ON links(link_source);
-CREATE INDEX IF NOT EXISTS idx_links_origin ON links(origin_page_id);
+-- idx_links_source and idx_links_origin are created by migration 11 after it
+-- adds the link_source and origin_page_id columns. Creating them here would
+-- fail on pre-v0.13 DBs during upgrade (table exists without the columns).
 
 -- ============================================================
 -- tags
```

(`src/core/schema-embedded.ts` also needs the same edit, or regenerate via `bun run build:schema`.)

## Tests pass

```
$ bun test test/pglite-engine.test.ts test/migrate.test.ts
...
  Migration 11 applied: links_provenance_columns
  ...
  15 migration(s) applied

 97 pass
 0 fail
 209 expect() calls
Ran 97 tests across 2 files. [3.70s]
```

All 15 migrations apply cleanly on a fresh install, including migration 11 which now owns both indexes without duplicates fighting it.

Happy to open a PR if you'd like — wanted to file the bug first since the impact is "every upgrading user gets wedged."

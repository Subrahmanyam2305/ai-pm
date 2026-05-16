---
title: >-
  v0.18.0 migration 21 fails on existing brains: pages_slug_key DROP blocked by
  files_page_slug_fkey
type: issue
slug: issue-360
createdAt: '2026-04-23T14:57:41Z'
number: 360
state: closed
labels: []
author: orendi84
assignees: []
comments: 1
created_at: '2026-04-23T14:57:41Z'
closed_at: '2026-05-10T03:34:18Z'
url: 'https://github.com/garrytan/gbrain/issues/360'
---
# v0.18.0 migration 21 fails on existing brains: pages_slug_key DROP blocked by files_page_slug_fkey

**State**: closed | **Labels**: none
**Author**: orendi84 | **Comments**: 1

## Summary

Upgrading an existing pre-v0.18.0 brain to v0.18.0 via `gbrain apply-migrations --yes` (or `gbrain upgrade`) fails at migration 21 (`pages_source_id_composite_unique`) with:

```
ERROR: cannot drop constraint pages_slug_key on table pages because other objects depend on it
DETAIL: constraint files_page_slug_fkey on table files depends on index pages_slug_key
```

## Root cause

Pre-v0.18.0 schemas declared `files.page_slug TEXT REFERENCES pages(slug) ON UPDATE CASCADE ON DELETE SET NULL`. That FK implicitly depends on the UNIQUE constraint `pages_slug_key`. Migration 21 (`src/core/migrate.ts:561`) does:

```sql
ALTER TABLE pages DROP CONSTRAINT IF EXISTS pages_slug_key;
```

...without first dropping the dependent FK.

`src/core/schema-embedded.ts:260-264` documents that this FK was deliberately removed for new installs:

> v0.18.0 Step 7: files gains source_id + page_id alongside the legacy page_slug (kept for backward compat until a later release). page_slug FK had ON UPDATE CASCADE -- removed because slugs are no longer stable. ON DELETE SET NULL is preserved via both page_slug and page_id.

But the migration path for existing brains never drops the FK, so every brain that existed before the schema-embedded change hits this.

## Impact

Every existing gbrain installation upgrading to v0.18.0 will hit this. New installs (via updated schema-embedded.ts) are unaffected. Reproduced on my own instance (Supabase Postgres 17, ~15k pages, empty files table; same failure reproduces regardless of whether the files table has rows).

## Suggested fix

Prepend to migration 21's SQL:

```sql
ALTER TABLE files DROP CONSTRAINT IF EXISTS files_page_slug_fkey;
```

The FK is made obsolete by migration 23's `files.page_id INTEGER REFERENCES pages(id)` - referential integrity for files -> pages rides on `page_id` from v0.18.0 onwards, so dropping the `page_slug` FK is the right cleanup anyway.

## Workaround (for anyone hitting this today)

Run the prerequisite DROP manually before `apply-migrations`:

```sql
ALTER TABLE files DROP CONSTRAINT IF EXISTS files_page_slug_fkey;
```

Then `gbrain apply-migrations --yes` proceeds cleanly.

## Environment

- gbrain 0.16.4 built from upstream/master @ `90c5d93`
- Supabase Postgres 17 via pooler (eu-west-1)
- ~15k pages, 130k chunks, empty files table

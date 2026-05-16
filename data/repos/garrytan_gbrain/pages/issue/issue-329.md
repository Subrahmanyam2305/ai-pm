---
title: >-
  Schema migration fails with 'column "page_slug" does not exist' on older
  Supabase brains
type: issue
slug: issue-329
createdAt: '2026-04-22T14:19:44Z'
number: 329
state: closed
labels: []
author: scout-create
assignees: []
comments: 1
created_at: '2026-04-22T14:19:44Z'
closed_at: '2026-05-10T03:35:52Z'
url: 'https://github.com/garrytan/gbrain/issues/329'
---
# Schema migration fails with 'column "page_slug" does not exist' on older Supabase brains

**State**: closed | **Labels**: none
**Author**: scout-create | **Comments**: 1

## Summary

Running `gbrain init --supabase --non-interactive --url <existing brain>` on a brain that was originally initialized at schema v1 errors out mid-migration with `column "page_slug" does not exist`. The migration partially applies (migrations 2 and 3 complete, several v4 tables create successfully) but `schema_version` never advances from 1, so subsequent `gbrain doctor` runs continue to advise `Run gbrain init to migrate`.

## Environment

- gbrain 0.10.1 (installed via `bun i -g gbrain`)
- Engine: Postgres (Supabase Session Pooler, port 6543)
- Brain size: 2,653 pages, 9,185 chunks
- Originally initialized at schema v1 (unknown exact gbrain version — likely 0.4.x–0.6.x)

## Reproduction

```
gbrain doctor
# [WARN] schema_version: Version 1, latest is 4. Run gbrain init to migrate.

GBRAIN_DATABASE_URL='postgresql://postgres:...@db.<ref>.supabase.co:6543/postgres' \
  gbrain init --supabase --non-interactive
```

Output (trimmed):
```
Running schema migration...
...
NOTICE: relation "idx_access_tokens_hash" already exists, skipping
NOTICE: relation "mcp_request_log" already exists, skipping
NOTICE: relation "files" already exists, skipping
column "page_slug" does not exist
```

`gbrain doctor` still reports `schema_version: Version 1` afterwards. Data is intact — no pages or chunks were lost.

## Suspected cause

One of the migration steps between v1 and v4 references a `page_slug` column that was either (a) renamed at some point, or (b) expected to exist before an earlier migration added it. The migration runner appears to abort without rolling back the partial progress, and also without bumping `schema_version`.

## Workaround

Unknown — unsafe to hand-patch on a production brain without knowing the intended schema deltas.

## Secondary UX note

Running bare `gbrain init` (no flags) on an existing Postgres-configured install silently overwrites `~/.gbrain/config.json` to point at a fresh local PGLite brain. Data on the remote Supabase brain is untouched, but until the user notices and restores the config, `gbrain stats` reports 0 pages and every command operates on an empty local brain. Suggest either (a) detecting the existing `engine: postgres` config and preserving it, or (b) at minimum printing a warning before overwriting.

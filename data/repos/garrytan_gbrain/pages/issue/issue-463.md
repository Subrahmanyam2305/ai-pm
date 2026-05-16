---
title: >-
  v0.16.0+ migrations fail with `column "source_id" does not exist` when
  upgrading existing Postgres brain from v0.15.4
type: issue
slug: issue-463
createdAt: '2026-04-27T01:26:18Z'
number: 463
state: closed
labels: []
author: berncode
assignees: []
comments: 2
created_at: '2026-04-27T01:26:18Z'
closed_at: '2026-05-02T17:39:15Z'
url: 'https://github.com/garrytan/gbrain/issues/463'
---
# v0.16.0+ migrations fail with `column "source_id" does not exist` when upgrading existing Postgres brain from v0.15.4

**State**: closed | **Labels**: none
**Author**: berncode | **Comments**: 2

**Summary**

`gbrain init` and `gbrain post-upgrade` both fail when upgrading an existing Postgres-backed brain from v0.15.4 (commit `fcf40a1`) to current master (commit `c78c3d0`, reporting version 0.22.2). The migration runner appears to execute pre-migration queries that reference columns added by later migrations, before those migrations have run. Result: schema is left at v15, no migrations 16–29 apply.

**Environment**

- gbrain: 0.22.2 (master tip, commit `c78c3d0`) — fails
- gbrain: 0.15.4 (commit `fcf40a1`) — works fine, current rollback target
- Engine: Postgres 17.9 (self-hosted Supabase on Hetzner)
- pgvector: 0.8.2
- pg_trgm, pgcrypto: present
- Install method: `bun add -g github:garrytan/gbrain`
- Brain size at time of upgrade attempt: 2,019 pages, 9,978 chunks, 1,921 links, 1,042 timeline entries
- Schema version on DB: 15 (per `gbrain post-upgrade` output: "Schema version 15 is behind latest 29")

**Reproduction**

1. Have an existing Postgres brain at schema v15 (i.e. successfully migrated to v0.15.4 last week using the standard `bun remove -g gbrain && bun add -g github:garrytan/gbrain && gbrain init && gbrain post-upgrade` flow).
2. Run `bun remove -g gbrain && bun add -g github:garrytan/gbrain` (pulls master, currently `c78c3d0`).
3. Run `gbrain init --url "$GBRAIN_DATABASE_URL"`.

**Observed**

```
Connecting to database...
Running schema migration...
[~8 NOTICE entries: "relation X already exists, skipping" — expected]
column "source_id" does not exist
```

`gbrain init` exits non-zero. No migrations applied.

Running `gbrain post-upgrade` produces the same root error wrapped in the migration orchestrator:

```
⚠️  Schema version 15 is behind latest 29.
   Schema migrations run automatically on next connectEngine() / initSchema().
   To run them now: gbrain init --migrate-only

=== Applying migration v0.16.0: Durable LLM agents land in the brain ... ===
=== v0.16.0 — Subagent runtime schema ===
[~8 NOTICE entries]
column "source_id" does not exist
Migration v0.16.0 reported status=failed.
```

**Root cause hypothesis**

The v0.16.0 migration's schema phase appears to issue a query that references `pages.source_id` or `files.source_id` before the v0.18.0 migration (`pages_source_id_composite_unique`, `files_source_id_page_id_ledger`) has run. These columns are introduced in:

- `src/core/migrate.ts:631`: `ALTER TABLE pages ADD COLUMN IF NOT EXISTS source_id TEXT ...`
- `src/core/migrate.ts:519`: `ALTER TABLE files ADD COLUMN IF NOT EXISTS source_id TEXT ...`

But the v0.16.0 migration is failing before reaching v0.18.0 in the sequence. This suggests either (a) a code path in initSchema/v0.16.0 that selects/filters on `source_id` unconditionally, or (b) migrations being executed out of declared order.

**Comparable prior incident (last week)**

Same pattern occurred a week ago when upgrading from v0.12.3 to v0.15.4: `gbrain init` failed with `column "link_source" does not exist` because the v0.13.0 migration (`links_provenance_columns`) hadn't applied. Workaround was to run the ALTER TABLE statements from `src/core/migrate.ts` lines 332–360 manually, then re-run `gbrain post-upgrade`, which then walked migrations 11–15 cleanly.

For v0.16.0+, the same workaround is impractical — it would require hand-running 14 migrations across multiple tables with composite foreign keys (`sources` table, `pages.source_id`, `files.source_id`, `pages_source_slug_key` constraint swap, etc.). Risk too high vs. benefit.

**Workaround**

Pin to v0.15.4 (`bun add -g github:garrytan/gbrain#fcf40a1`). All v0.16.0+ features are unavailable but the brain is fully operational at v0.15.4 schema.

**Suggested fixes (in order of preference)**

1. Audit the v0.16.0 migration entry path for any query referencing columns introduced in later migrations, and gate them behind a schema-version check.
2. Add an integration test that boots a Postgres brain at schema v15 (the v0.15.4 release schema) and verifies that `gbrain init` + `gbrain post-upgrade` walk it forward to schema v29 without error. This would have caught both this incident and the v0.13.0 `link_source` incident.
3. Tag releases (`git tag v0.15.4`, `v0.16.0`, etc.). Currently the repo has zero tags, which makes it impossible for users to pin to a known-stable version without spelunking through git log for commits whose messages mention versions. This is a meaningful contributor to migration breakage going undetected — there's no "last known good" marker.

**Verbose reproduction logs available on request.** Happy to attach the full `gbrain post-upgrade` output (including all PostgreSQL NOTICE/WARNING entries) if useful for triage.

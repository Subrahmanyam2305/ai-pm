---
title: >-
  backfillEffectiveDate (v0.29.1 wave) crashes with UNSAFE_TRANSACTION on
  Postgres — executeRaw('BEGIN') incompatible with postgres.js
type: issue
slug: issue-737
createdAt: '2026-05-08T07:37:36Z'
number: 737
state: closed
labels: []
author: onetechgroupll
assignees: []
comments: 2
created_at: '2026-05-08T07:37:36Z'
closed_at: '2026-05-10T03:34:51Z'
url: 'https://github.com/garrytan/gbrain/issues/737'
---
# backfillEffectiveDate (v0.29.1 wave) crashes with UNSAFE_TRANSACTION on Postgres — executeRaw('BEGIN') incompatible with postgres.js

**State**: closed | **Labels**: none
**Author**: onetechgroupll | **Comments**: 2

## Repro

1. Postgres-backed brain (postgres.js v3.x), schema_version=43 (post-v37–v43 migrations applied).
2. `gbrain apply-migrations --force-retry 0.29.1 --yes && gbrain apply-migrations --yes`
3. v0.29.1 wave ends as `PARTIAL`. Same crash via `gbrain reindex-frontmatter --force --yes`:

```
UNSAFE_TRANSACTION: Only use sql.begin, sql.reserved or max: 1
```

## Root cause

In `src/core/backfill-effective-date.ts` around line 181:

```ts
if (isPostgres) {
  await engine.executeRaw(`BEGIN`);
  await engine.executeRaw(`SET LOCAL statement_timeout = '600s'`);
}
```

postgres.js refuses raw `BEGIN`/`COMMIT` strings on a pooled connection by design — the explicit transaction has to go through `sql.begin(async (sql) => …)` or a reserved connection. The comment in the file even notes "postgres.js's `transaction` would be cleaner but we're using executeRaw for engine portability" — that portability assumption broke when postgres.js tightened its safety check.

## Effect

The host-work phase of v0.29.1 (effective_date backfill) cannot complete on Postgres brains. Doctor reports `[FAIL] minions_migration: MINIONS HALF-INSTALLED (partial migration: 0.29.1)` indefinitely. Same crash blocks `gbrain reindex-frontmatter`, which doctor itself recommends as the fix path for the related `effective_date_health` warning — so operators end up in a loop where the recommended fix triggers the same bug.

## Suggested fix

Wrap the per-batch UPDATE loop in `sql.begin()` for the postgres engine, keeping the `executeRaw` path for PGLite. Or expose an `engine.transaction(fn)` helper that picks the right pattern per engine, so future host-work scripts don't repeat this footgun.

## Workaround for affected operators

Run the bulk fallback directly in psql, then accept the PARTIAL ledger entry until the fix lands:

```sql
UPDATE pages
   SET effective_date = updated_at,
       effective_date_source = 'fallback'
 WHERE effective_date IS NULL;
```

This sets every page to the v0.29.1 `fallback` source. Pages with parseable frontmatter dates are then flagged by `doctor`'s `effective_date_health` check (`N fell back to updated_at despite parseable frontmatter date`), but that's a recoverable WARN — and the recovery path (`gbrain reindex-frontmatter`) is exactly what's blocked by this same bug, so a fix here unblocks both.

## Environment

- gbrain v0.30.0 (master @ 1399e51)
- `src/core/postgres-engine.ts` using postgres.js
- Local Postgres :5433/gbrain, 828 pages, schema_version=43


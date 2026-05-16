---
title: >-
  PGLite initSchema fails on mid-migration installs — source_id index created
  before column exists
type: issue
slug: issue-396
createdAt: '2026-04-24T10:14:01Z'
number: 396
state: closed
labels: []
author: jkrums
assignees: []
comments: 1
created_at: '2026-04-24T10:14:01Z'
closed_at: '2026-05-10T03:34:59Z'
url: 'https://github.com/garrytan/gbrain/issues/396'
---
# PGLite initSchema fails on mid-migration installs — source_id index created before column exists

**State**: closed | **Labels**: none
**Author**: jkrums | **Comments**: 1

## Summary

`PGLITE_SCHEMA_SQL` in `src/core/pglite-schema.ts` runs `CREATE INDEX IF NOT EXISTS idx_pages_source_id ON pages(source_id)` (line 63) every time `initSchema()` is called. The migration loop that adds `pages.source_id` (migration v21) runs **after** this. On a mid-migration install (any DB that predates v21), the sequence is:

1. `initSchema()` → `db.exec(PGLITE_SCHEMA_SQL)`
2. `CREATE TABLE IF NOT EXISTS pages (...)` → no-op (pages already exists from schema v4)
3. `CREATE INDEX IF NOT EXISTS idx_pages_source_id ON pages(source_id)` → **fails with `column \"source_id\" does not exist`**
4. Migrations never run.

The implicit assumption is that the schema SQL is only executed against either a fresh DB (where `CREATE TABLE` just created `pages` with `source_id`) or an already-current DB (where the column was added by a prior migration run). Any install caught between those two states is wedged.

## Impact

A PGLite install at schema v4 was stuck wedged for 3 days across `gbrain apply-migrations` runs (v0.11.0, v0.12.0, v0.12.2 all recorded as `partial` in `~/.gbrain/migrations/completed.jsonl`). Each failure in `upgrade-errors.jsonl` is a terse `column \"source_id\" does not exist` with no hint that the schema SQL itself is the culprit — all the data-migration orchestrators point at their own schema phase, which just shells out to `gbrain init --migrate-only` and gets the same error.

In our case, the nightly `gbrain sync` launchd job ran successfully enough to mask the wedge (sync skips non-fatally on individual-file errors), so it wasn't obvious until we tried to upgrade the gbrain version.

## Environment

- gbrain `0.20.4` (commit `11abb24`)
- Wedged from schema v4; the failing path affects any install that hasn't already applied migration v21 before picking up a version of the schema SQL that includes the `idx_pages_source_id` line.
- PGLite engine (`~/.gbrain/brain.pglite`)
- Node 24.14.1 / macOS 24.6.0

## Reproduction

Starting state: PGLite DB at schema v4 (i.e. any install from before v21 was introduced).

```
$ npx gbrain init --migrate-only
column \"source_id\" does not exist
```

No stack, no hint at the offending SQL statement, no recovery suggestion. `gbrain apply-migrations --yes` produces the same error wrapped by the data-migration orchestrator:

```
Migration v0.12.2 is WEDGED (3+ consecutive partials with no completion).
Check ~/.gbrain/upgrade-errors.jsonl for the last failure reasons, fix the underlying issue, then run:
  gbrain apply-migrations --force-retry 0.12.2
```

`--force-retry` does not help because the underlying schema SQL keeps failing.

## Root cause

```ts
// src/core/pglite-engine.ts:86
async initSchema(): Promise<void> {
  await this.db.exec(PGLITE_SCHEMA_SQL);   // ← line 63 of schema fails here
  const { applied } = await runMigrations(this);  // ← never reached
}
```

```sql
-- src/core/pglite-schema.ts line 63 (inside PGLITE_SCHEMA_SQL)
CREATE INDEX IF NOT EXISTS idx_pages_source_id ON pages(source_id);
```

The `CREATE INDEX` cannot be guarded by a column-level `IF NOT EXISTS`; Postgres does not support that. The table-level `IF NOT EXISTS` on the preceding `CREATE TABLE` hides the fact that the column isn't actually there.

## Suggested fixes

A few options, in increasing order of invasiveness:

**Option 1 — Gate the index creation on the column.** Wrap just the `source_id` index (and any other v18.0-added columns the schema SQL references) in a `DO $$ ... IF EXISTS ... END $$` block:

```sql
DO $$ BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
     WHERE table_name = 'pages' AND column_name = 'source_id'
  ) THEN
    CREATE INDEX IF NOT EXISTS idx_pages_source_id ON pages(source_id);
  END IF;
END $$;
```

Minimal change, preserves the \"schema SQL is always safe to re-run\" property. Once migration v21 runs on the next `initSchema()` call and adds the column, the next `initSchema()` will create the index.

**Option 2 — Move the index into migration v21 alongside the column add.** v21 already creates the index in its pglite branch (`pglite-schema.ts` line 40-41 of the `sqlFor.pglite` block). If the schema SQL trusts migrations to own v18.0-added columns entirely, the schema SQL can stop trying to create indexes on them. Cleaner separation of concerns — \"schema SQL owns the latest shape, migrations own the evolution,\" but doesn't overlap.

**Option 3 — Defer `initSchema()`'s schema SQL pass until migrations complete.** Run migrations first, then the schema SQL (which should be idempotent against the post-migration shape). Biggest change but also the most robust — it removes the ordering dependency entirely.

Happy to send a PR for option 1 if that'd help.

## Workaround

For anyone else hitting this before the fix ships, bypass `initSchema()` entirely and call `runMigrations()` directly against the existing engine. Once migrations complete and the column exists, `gbrain init --migrate-only` works normally:

```ts
// migrate-bypass.mts
import { PGLiteEngine } from 'gbrain/pglite-engine';
import { runMigrations } from './node_modules/gbrain/src/core/migrate.ts';

const engine = new PGLiteEngine();
await engine.connect({
  database_path: \`\${process.env.HOME}/.gbrain/brain.pglite\`,
  engine: 'pglite',
});
try {
  const { applied, current } = await runMigrations(engine);
  console.log(\`Applied \${applied} migration(s). Schema now at v\${current}.\`);
} finally {
  await engine.disconnect();
}
```

Run with `npx tsx migrate-bypass.mts`. (Separate caveat: migration v24 also fails on PGLite for a different reason — see #395.)

## Related

- #395 — v24 `rls_backfill_missing_tables` fails on PGLite (missing `engine.kind` gate). These two issues compound: even after working around this one by bypassing `initSchema()`, v24 still needs manual handling.

---
title: v24 rls_backfill_missing_tables fails on PGLite — missing engine.kind gate
type: issue
slug: issue-395
createdAt: '2026-04-24T10:11:16Z'
number: 395
state: closed
labels: []
author: jkrums
assignees: []
comments: 0
created_at: '2026-04-24T10:11:16Z'
closed_at: '2026-04-28T09:16:25Z'
url: 'https://github.com/garrytan/gbrain/issues/395'
---
# v24 rls_backfill_missing_tables fails on PGLite — missing engine.kind gate

**State**: closed | **Labels**: none
**Author**: jkrums | **Comments**: 0

## Summary

Migration `v24` (`rls_backfill_missing_tables`, introduced in v0.18.1) fails on PGLite installs because it unconditionally runs `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` on tables that only exist in the Postgres schema (`subagent_messages`, `access_tokens`, `mcp_request_log`, `subagent_tool_executions`, `subagent_rate_leases`, etc.). PGLite's `pglite-schema.ts` deliberately omits these tables (comment at top: "No access_tokens / mcp_request_log (local-only, no remote auth)").

Other migrations that are Postgres-only correctly guard with `if (engine.kind === 'pglite') return;` (see v23 `files_source_id_page_id_ledger`). v24 is missing that gate.

## Environment

- gbrain `0.20.4` (commit `11abb24`)
- PGLite engine (`~/.gbrain/brain.pglite`)
- Node 24.14.1 / macOS 24.6.0

## Reproduction

Any PGLite install reaching schema v23 will hit this on the next `initSchema()` / `gbrain init --migrate-only`:

```
  [24] rls_backfill_missing_tables...
error: relation "subagent_messages" does not exist
  severity: ERROR
  code: 42P01
  where: 'SQL statement "ALTER TABLE subagent_messages ENABLE ROW LEVEL SECURITY"
          PL/pgSQL function inline_code_block line 23 at SQL statement'
```

## Suggested fix

Add an engine gate at the top of the v24 handler, matching the pattern already used in v23:

```ts
// src/core/migrate.ts around line 748 (v24 entry)
{
  version: 24,
  name: 'rls_backfill_missing_tables',
  sql: '',
  handler: async (engine) => {
    if (engine.kind === 'pglite') return;
    // ... existing RLS backfill SQL
  },
},
```

PGLite is single-process / single-user with no PostgREST exposure, so there's nothing to backfill — a no-op is the correct behavior (already documented in the RLS doctor check: `[OK] rls: Skipped (PGLite — no PostgREST exposure, RLS not applicable)`).

## Workaround

For anyone else hitting this before the fix ships, mark v24 done manually:

```js
// requires @electric-sql/pglite loaded with extensions: { vector, pg_trgm }
await db.query(
  "INSERT INTO config (key, value) VALUES ('version', '24') ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value"
);
```

## Related observation (separate issue, flagging for context)

While debugging this, I also hit a second issue on the same install: `PGLITE_SCHEMA_SQL` in `pglite-schema.ts:63` runs `CREATE INDEX IF NOT EXISTS idx_pages_source_id ON pages(source_id)` before the migration loop runs. On a mid-migration install (pre-v21 where `pages.source_id` doesn't exist yet), `CREATE TABLE IF NOT EXISTS pages` is a no-op against the old schema and the bare CREATE INDEX fails before migrations get a chance to add the column. Our DB was wedged at schema v4 since Apr 22 for this reason. Happy to file separately if helpful.

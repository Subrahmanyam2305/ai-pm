---
title: >-
  Bug: initSchema() not called during serve — migrations skipped for existing
  databases
type: issue
slug: issue-651
createdAt: '2026-05-05T16:30:45Z'
number: 651
state: closed
labels: []
author: oyi77
assignees: []
comments: 0
created_at: '2026-05-05T16:30:45Z'
closed_at: '2026-05-07T03:58:21Z'
url: 'https://github.com/garrytan/gbrain/issues/651'
---
# Bug: initSchema() not called during serve — migrations skipped for existing databases

**State**: closed | **Labels**: none
**Author**: oyi77 | **Comments**: 0

## Bug Description

When `gbrain serve` (or `gbrain serve --http`) starts, it calls `connectEngine()` which calls `engine.connect()` and then `connectWithRetry()`. Neither of these calls `initSchema()`.

`initSchema()` is only called from `gbrain init`, meaning that if a brain was created with an older version of gbrain and then starts serving with a newer version, **all schema migrations are skipped** — including critical column additions like `deleted_at`, `agent_name`, `source_id`, etc.

This causes runtime errors like:
```
column "deleted_at" does not exist
```

## Root Cause

The `initSchema()` method in `PGLiteEngine` and `PostgresEngine` does two critical things:
1. **`applyForwardReferenceBootstrap()`** — adds columns like `source_id`, `deleted_at`, `agent_name`, `link_source`, `origin_page_id`, `language`, `symbol_name` to existing tables
2. **`runMigrations()`** — applies all numbered schema migrations (v2–v36)

But `initSchema()` is only called from `gbrain init` (see `src/commands/init.ts`), not from the serve flow:

```
connectEngine() → createEngine() → connectWithRetry() → engine.connect()
                                                                      ↑
                                                          initSchema() NEVER CALLED
```

## Impact

- **gbrain stats/doctor** returns `column "deleted_at" does not exist`
- **MCP tool calls** that reference new columns fail
- **Soft-delete** operations fail (v0.26.5 feature)
- **OAuth client operations** fail with HTTP 500
- Any MCP query using new columns crashes

## Fix

`initSchema()` should be called automatically when the engine connects, as a self-healing migration. The `serve` and `serve-http` commands should ensure `initSchema()` runs before accepting requests.

Two approaches:
1. **Preferred**: Call `initSchema()` in `PGLiteEngine.connect()` and `PostgresEngine.connect()` after PGlite/Postgres connection is established (idempotent, safe for concurrent connections)
2. **Alternative**: Call `initSchema()` in `connectEngine()` in `cli.ts` before returning the engine

## Workaround

Running `gbrain init --migrate-only` manually before starting gbrain serve applies pending migrations:
```bash
gbrain init --migrate-only
gbrain serve
```

## Reproduction

1. Create a brain with gbrain v0.22 or earlier
2. Upgrade to gbrain v0.27
3. Run `gbrain serve`
4. Call any MCP tool or `gbrain stats`
5. Observe `column "deleted_at" does not exist` error

## Environment

- gbrain v0.27.0
- PGLite engine
- Database created with v0.22 or earlier

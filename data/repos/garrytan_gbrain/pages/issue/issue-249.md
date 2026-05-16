---
title: 'Bug: MCP get_timeline returns empty [] while CLI timeline works'
type: issue
slug: issue-249
createdAt: '2026-04-20T13:24:35Z'
number: 249
state: open
labels: []
author: lrawnsley
assignees: []
comments: 0
created_at: '2026-04-20T13:24:35Z'
url: 'https://github.com/garrytan/gbrain/issues/249'
---
# Bug: MCP get_timeline returns empty [] while CLI timeline works

**State**: open | **Labels**: none
**Author**: lrawnsley | **Comments**: 0

## Description

When calling `get_timeline` via the MCP server, it consistently returns an empty array `[]` even when timeline entries exist for the page. The CLI `gbrain timeline <slug>` command returns the correct entries for the same page.

## Steps to Reproduce

1. Start the GBrain MCP server (e.g., via Hermes native MCP client)
2. Add timeline entries to a page using CLI: `gbrain put companies/example` with `<!-- timeline -->` section
3. Verify entries exist via CLI: `gbrain timeline companies/example` → shows entries
4. Call `get_timeline` via MCP with `{"slug": "companies/example"}` → returns `[]`

## Expected Behavior

MCP `get_timeline` should return the same timeline entries as the CLI.

## Actual Behavior

MCP `get_timeline` returns `[]` (empty array).

## Root Cause Hypothesis

The MCP server holds an open PGLite connection while running. When the CLI creates a *new* PGLite connection, the lock mechanism (`pglite-lock.ts`) prevents concurrent access. The MCP server's long-lived PGLite connection may not see data written by a separate CLI process, or the lock contention may cause the query to silently fail/return empty.

PGLite uses embedded Postgres (WASM) which only supports one connection at a time. The lock file mechanism (`mkdir`-based advisory lock at `.gbrain-lock/`) is intended to prevent concurrent access, but the MCP server holding a persistent connection means:
- CLI operations can't acquire the lock while MCP is running (timeout after 30s)
- Any CLI writes happen in a separate PGLite instance that the MCP server's connection never sees

## Environment

- GBrain branch: `zero-openai-stack`
- Engine: PGLite (WASM)
- MCP server: started via Hermes native MCP client (stdio transport)
- CLI: `bun run src/cli.ts` (compiled binary broken due to #bunfs-bug)

## Workaround

Stop the MCP server before using the CLI, or use the CLI exclusively (which works correctly).

## Suggested Fix

1. When the MCP server receives a `get_timeline` call, it should use its own existing PGLite connection rather than trying to create a new one
2. Ensure the MCP server's PGLite connection sees the latest data (e.g., by refreshing/reconnecting before the query, or using a shared connection pool)
3. Consider having the MCP server proxy CLI commands instead of using a separate engine instance

---
title: >-
  gbrain serve (stdio MCP) never connects to Claude Code on Windows — PGLite
  cold start exits before handshake completes
type: issue
slug: issue-739
createdAt: '2026-05-08T09:09:57Z'
number: 739
state: open
labels:
  - bug
author: T0R0-xp
assignees: []
comments: 0
created_at: '2026-05-08T09:09:57Z'
url: 'https://github.com/garrytan/gbrain/issues/739'
---
# gbrain serve (stdio MCP) never connects to Claude Code on Windows — PGLite cold start exits before handshake completes

**State**: open | **Labels**: bug
**Author**: T0R0-xp | **Comments**: 0

## Environment

- OS: Windows 11
- Shell: PowerShell 7.6.1
- Bun: 1.3.13
- gbrain: 0.30.0 (compiled binary, fresh install)
- Claude Code: latest
- Brain: PGLite at `C:\Users\espge\.gbrain\brain.pglite`
- Brain repo: `D:\R0-BRAIN`
- Schema: v43 (fresh init, all 39 migrations applied clean)

## Problem

`gbrain serve` starts and prints `Starting GBrain MCP server (stdio)...` but exits 
immediately. Claude Code never sees the MCP tools (`mcp__gbrain__*` not available).

This happens on both:
- A brain upgraded from v0.28.10 (schema v39, migration v0.29.1 blocked — see below)
- A **fresh brain** initialized from scratch with `gbrain init --pglite` (schema v43, 
  zero pages, no migration issues)

The MCP server is consistently unavailable regardless of schema state.

## Reproduction

```powershell
# Fresh brain, schema v43, no migration issues
cd D:\R0-BRAIN
$env:GBRAIN_REPO = "D:\R0-BRAIN"
C:\Users\espge\.bun\bin\gbrain.exe serve
```

Output:
[ai.gateway] recipe "google" declares an embedding touchpoint without max_batch_tokens...
[ai.gateway] recipe "ollama" declares an embedding touchpoint without max_batch_tokens...
[ai.gateway] recipe "litellm" declares an embedding touchpoint without max_batch_tokens...
Starting GBrain MCP server (stdio)...

Process exits. Does not block. Claude Code reports `GBRAIN_UNAVAILABLE` — 
`mcp__gbrain__*` tools never appear.



## Additional diagnostic: exit code

After `gbrain serve` prints "Starting GBrain MCP server (stdio)..." and exits:

```powershell
echo "Exit code: $LASTEXITCODE"
# Output: 0
```

Exit code 0 — the process believes it completed successfully. This confirms 
the server is not crashing — it thinks its job is done. The stdio event loop 
is not registering a keep-alive, so the process exits cleanly instead of 
blocking for incoming MCP connections.

Hypothesis: on Windows, Bun's compiled binary may not treat an open stdio 
pipe as a reason to keep the event loop alive. The server registers its 
handlers and then the process exits because nothing holds the loop open.

Possible fix direction: add an explicit `process.stdin.resume()` or 
equivalent keep-alive in `src/mcp/server.ts` before the startup log line.


## What was tried

1. **Fix `.exe` in `.mcp.json`** — command path changed from `gbrain` to 
   `C:\Users\espge\.bun\bin\gbrain.exe`. No change.

2. **Pre-launching `gbrain serve` before opening VS Code** — Claude Code still 
   launches its own stdio process and times out. Does not attach to the running one.

3. **HTTP mode** (`gbrain serve --http --port 3001`) — fails with 
   `No database connection: connect() has not been called. Fix: Run gbrain init 
   --supabase or gbrain init --url`. HTTP mode requires Postgres/Supabase, 
   not compatible with PGLite.

4. **Global `.mcp.json`** at `C:\Users\espge\.claude\settings.json` — Claude Code 
   does not read global MCP config on Windows; only reads `.mcp.json` from the 
   open repo directory.

5. **Fresh reinstall** — deleted `brain.pglite` and `D:\R0-BRAIN`, ran 
   `gbrain init --pglite` from scratch (schema v43 clean). Same result.

6. **`gbrain init --mcp-only`** — requires `--issuer-url` (remote server). 
   Not applicable for local PGLite setup.

## Related: migration bug on upgrade path (separate but related)

On upgrade from v0.28.10, `apply-migrations --yes` fails before the fresh-init 
workaround:
=== v0.29.1 — backfill effective_date for existing pages ===
column "effective_date" does not exist
Migration v0.29.1 reported status=failed.

This is also reported in #737. The fresh init workaround bypasses this but does not 
fix the underlying stdio MCP issue.

## Expected behavior

`gbrain serve` should block (stay alive) listening on stdio, allowing Claude Code to 
connect and use `mcp__gbrain__*` tools.

## Hypothesis

The process exits immediately after printing the startup message because PGLite 
initialization either fails silently or completes and closes the event loop before 
the stdio transport registers a keep-alive. On Unix this may not reproduce because 
process lifecycle on Windows with Bun compiled binaries behaves differently.

## Impact

GBrain MCP is completely non-functional on Windows with PGLite + Claude Code. 
The CLI works correctly (`gbrain put`, `gbrain search`, `gbrain doctor` all function). 
Only the stdio MCP transport is broken.

`--http` mode as a workaround requires Postgres which adds a hard dependency 
(Docker always running) for a use case that PGLite 

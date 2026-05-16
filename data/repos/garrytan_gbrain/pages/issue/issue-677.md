---
title: >-
  PGLite MCP server and maintenance commands need a cooperative single-owner
  mode
type: issue
slug: issue-677
createdAt: '2026-05-06T15:10:29Z'
number: 677
state: open
labels: []
author: thecolormaroun
assignees: []
comments: 0
created_at: '2026-05-06T15:10:29Z'
url: 'https://github.com/garrytan/gbrain/issues/677'
---
# PGLite MCP server and maintenance commands need a cooperative single-owner mode

**State**: open | **Labels**: none
**Author**: thecolormaroun | **Comments**: 0

## Summary

PGLite is the zero-config default, but real agent hosts often keep `gbrain serve` running continuously as an MCP subprocess. Because PGLite has single-process ownership, that live MCP server can prevent maintenance commands from running in a second process.

In a local agent setup, the only reliable workaround was to add a host-specific wrapper that:

1. stops the agent gateway,
2. waits for the `gbrain serve` subprocess to exit,
3. runs `gbrain extract` / `gbrain embed` / `gbrain dream`,
4. restarts the gateway.

That works, but it is brittle and causes avoidable agent downtime. Ideally a PGLite-backed install should not need host-specific stop/start orchestration just to get the full gbrain maintenance loop.

## Environment

- gbrain `0.18.2`
- macOS / launchd
- Engine: PGLite
- MCP config runs `gbrain serve` as the long-lived server process
- Maintenance desired: `dream`, `embed --stale`, extraction, and/or autopilot

## Reproduction Shape

1. Initialize a local PGLite brain.
2. Start `gbrain serve` as an MCP server and leave it running under an agent host.
3. From another process, run maintenance commands such as:

```sh
gbrain extract all --source db --json
gbrain embed --stale
gbrain dream --dry-run --json --dir <repo>
gbrain autopilot --status
gbrain sync --watch
```

4. The second process may block or time out waiting for PGLite ownership. In one observed case, even `gbrain autopilot --help` / `--status` hit `GBrain: Timed out waiting for PGLite lock` because the CLI path tried to open the engine before answering.

## Actual Behavior

- `gbrain serve` and maintenance commands compete for PGLite ownership.
- `gbrain autopilot --install` can install a separate long-lived daemon on macOS, but on PGLite that daemon competes with the already-running MCP server.
- The documented inline fallback is useful once autopilot owns the process, but it does not solve the common host topology where `gbrain serve` is already the long-lived owner.
- Host agents need custom wrappers that temporarily stop their gateway before maintenance.

## Expected Behavior

PGLite mode should offer a first-class cooperative path where the live gbrain owner can also run maintenance, or where installing maintenance refuses / guides instead of creating a competing owner.

Possible fixes:

- Add a maintenance scheduler inside `gbrain serve`, e.g. `gbrain serve --with-maintenance` or config-driven dream/autopilot scheduling.
- Expose maintenance commands through MCP/tools so the existing `serve` process runs `dream`, `embed`, `extract`, etc. inside the active PGLite owner.
- Make `gbrain autopilot --install` detect PGLite and either install a PGLite-safe cooperative mode or refuse with a clear instruction.
- Make `autopilot --help`, `--status`, and other non-mutating informational commands avoid opening/locking the PGLite engine.
- Add `doctor` guidance when PGLite is configured and both `gbrain serve` and a maintenance daemon/watch loop are likely to coexist.

## Why This Matters

The current behavior creates a sharp edge for the most attractive local setup: zero-config PGLite plus a live agent/MCP server. Users can have a live MCP brain or autonomous maintenance, but not both without host-specific process choreography.

A native cooperative maintenance path would let local PGLite users get the full gbrain value proposition -- MCP access, embeddings, dream cycle, extraction, and autopilot -- without writing launchd wrappers that stop and restart their agent.


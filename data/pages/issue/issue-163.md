---
title: >-
  autopilot: embed/health steps fail with 'No database connection: connect() has
  not been called' after sync
type: issue
slug: issue-163
createdAt: '2026-04-16T19:03:29Z'
number: 163
state: closed
labels: []
author: notjbg
assignees: []
comments: 1
created_at: '2026-04-16T19:03:29Z'
closed_at: '2026-05-10T03:34:25Z'
url: 'https://github.com/garrytan/gbrain/issues/163'
---
# autopilot: embed/health steps fail with 'No database connection: connect() has not been called' after sync

**State**: closed | **Labels**: none
**Author**: notjbg | **Comments**: 1

## Environment
- gbrain 0.10.1
- Engine: Postgres (Supabase)
- Brain: ~31k pages
- Platform: macOS, Bun runtime (autopilot via launchd)

## Symptom
In the autopilot cycle, `sync` completes successfully, then the very next steps (`embed`, `health`, and sometimes the subsequent cycle's `sync`) fail with:

```
[2026-04-16T18:24:16] [embed] ERROR: No database connection: connect() has not been called. Fix: Run gbrain init --supabase or gbrain init --url <connection_string>
[2026-04-16T18:24:16] [health] ERROR: No database connection: connect() has not been called. …
[2026-04-16T18:29:16] [reconnect] ERROR: undefined is not an object (evaluating 'config.poolSize')
[2026-04-16T18:29:16] [sync] ERROR: No database connection: connect() has not been called. …
```

Pattern: `sync` finishes normally (emits `Done: N links, M timeline entries from 31812 pages`) and the shared engine is left in a disconnected state for the next step.

## Hypothesis
`performSync` (in `src/core/sync.ts` or `src/commands/sync.ts`) calls `engine.disconnect()` at the end, but the autopilot loop owns the engine and expects it to stay connected across all four phases (sync → extract → embed → health). The engine/config object is then undefined when reconnect is attempted (see companion issue on the poolSize crash).

## Impact
- First cycle's embed + health always fail after sync.
- Health-based adaptive-interval logic at `autopilot.ts:128-142` can't read `brain_score`, so scheduling degrades.
- Combined with the reconnect bug below, every cycle after the first fails, triggering the 5-strike shutdown.

## Expected
Shared engine instance remains connected for the full cycle. Either `performSync` should not disconnect an engine it didn't create, or autopilot should explicitly re-`connect()` before the next step.

## Reproduction
1. Install autopilot against a Postgres-backed brain.
2. Observe `~/.gbrain/autopilot.log` across a cycle.

## Relevant files
- `src/commands/autopilot.ts:96-124` (cycle body)
- `src/commands/sync.ts` / `src/core/sync.ts` — `performSync` teardown

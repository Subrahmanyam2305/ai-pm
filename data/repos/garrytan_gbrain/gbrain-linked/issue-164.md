---
title: >-
  autopilot: reconnect path crashes with 'undefined is not an object (evaluating
  config.poolSize)'
type: issue
tags:
  - issue
---
# autopilot: reconnect path crashes with 'undefined is not an object (evaluating config.poolSize)'

**State**: closed | **Labels**: none
**Author**: notjbg | **Comments**: 1

## Environment
- gbrain 0.10.1
- Engine: Postgres (Supabase)
- Platform: macOS, Bun runtime (autopilot via launchd)

## Symptom
When the autopilot health check fails and falls into the reconnect branch at `src/commands/autopilot.ts:95-103`:

```ts
try {
  await engine.getConfig('version');
} catch {
  try {
    await engine.disconnect();
    await (engine as any).connect?.();
  } catch (e) { logError('reconnect', e); }
}
```

…it logs:

```
[2026-04-16T18:29:16] [reconnect] ERROR: undefined is not an object (evaluating 'config.poolSize')
[2026-04-16T18:34:31] [reconnect] ERROR: undefined is not an object (evaluating 'config.poolSize')
```

`engine.disconnect()` appears to null out the engine's internal `config`; the subsequent `connect?.()` call then reads `config.poolSize` on an undefined config and crashes.

## Impact
- Recovery path from the 'No database connection' bug (#sibling-issue) never succeeds.
- Every subsequent cycle phase fails with 'connect() has not been called'.
- Autopilot tallies 5 consecutive failures and self-terminates.

## Expected
The reconnect path either:
- restores or re-reads config before calling `connect()`, or
- re-instantiates the engine from the original connection string rather than reusing the torn-down instance.

## Reproduction
1. Put the engine into a disconnected state (see companion issue on sync disconnecting the shared engine).
2. Wait for next cycle; reconnect attempt crashes.

## Relevant files
- `src/commands/autopilot.ts:95-103` (reconnect site)
- `src/core/postgres-engine.ts` — `connect()` / `disconnect()` config handling

---
title: Autopilot crashes on Postgres reconnect — `config.poolSize` undefined
type: issue
slug: issue-167
createdAt: '2026-04-17T03:20:44Z'
number: 167
state: closed
labels: []
author: notjbg
assignees: []
comments: 1
created_at: '2026-04-17T03:20:44Z'
closed_at: '2026-05-10T03:34:24Z'
url: 'https://github.com/garrytan/gbrain/issues/167'
---
# Autopilot crashes on Postgres reconnect — `config.poolSize` undefined

**State**: closed | **Labels**: none
**Author**: notjbg | **Comments**: 1

## Environment

- gbrain 0.10.1
- Postgres engine on Supabase (`DATABASE_URL` + `SUPABASE_PROJECT_REF` set)
- macOS 14 arm64, launchd-installed autopilot
- Brain size at time of report: 31,242 pages · 87,105 chunks · 100% embed coverage

## Symptom

From `~/.gbrain/autopilot.err`:

```
[2026-04-16T18:18:44] [reconnect] ERROR: undefined is not an object (evaluating 'config.poolSize')
[2026-04-16T18:18:44] [sync]      ERROR: No database connection: connect() has not been called.
[2026-04-16T18:18:44] [embed]     ERROR: No database connection: connect() has not been called.
[2026-04-16T18:18:44] [health]    ERROR: No database connection: connect() has not been called.
[2026-04-16T18:24:02] [reconnect] ERROR: undefined is not an object (evaluating 'config.poolSize')
...repeats for 5 cycles...
5 consecutive cycle failures. Stopping autopilot.
```

Once `reconnect` throws, the engine stays disconnected and every subsequent step (sync / extract / embed / health) fails with "No database connection." After 5 such cycles the daemon exits. launchd `KeepAlive` restarts it, but each restart loses adaptive scheduling state and drops any in-progress embed batch.

## Root cause

`src/commands/autopilot.ts:101-102` calls reconnect without passing a config:

```ts
await engine.disconnect();
await (engine as any).connect?.();   // ← no args
```

`src/core/postgres-engine.ts:32-33` dereferences `config.poolSize` unconditionally:

```ts
async connect(config: EngineConfig & { poolSize?: number }): Promise<void> {
  if (config.poolSize) {                // ← throws when config is undefined
```

## Suggested fix

Either guard the engine signature:

```ts
async connect(config?: EngineConfig & { poolSize?: number }): Promise<void> {
  if (config?.poolSize) { ... }
```

…or capture the original config at autopilot startup and re-pass it on reconnect:

```ts
// at startup
const initialConfig = await engine.getConfig();
// on reconnect
await engine.disconnect();
await engine.connect(initialConfig);
```

Happy to open a PR if useful.

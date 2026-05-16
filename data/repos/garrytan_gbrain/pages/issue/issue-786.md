---
title: 'v0.29.1 orchestrator: phaseBBackfill + phaseCVerify miss engine.connect() call'
type: issue
slug: issue-786
createdAt: '2026-05-09T18:09:24Z'
number: 786
state: closed
labels: []
author: ethanbeard
assignees: []
comments: 1
created_at: '2026-05-09T18:09:24Z'
closed_at: '2026-05-10T03:34:08Z'
url: 'https://github.com/garrytan/gbrain/issues/786'
---
# v0.29.1 orchestrator: phaseBBackfill + phaseCVerify miss engine.connect() call

**State**: closed | **Labels**: none
**Author**: ethanbeard | **Comments**: 1

## Symptom

Running `gbrain apply-migrations --yes` after upgrading from v0.28.9 → v0.30.2 against Supabase Postgres reports:

```
Migration v0.29.1 reported status=failed.
{"version":"0.29.1","status":"partial","phases":[{"name":"schema","status":"complete"},{"name":"backfill_effective_date","status":"failed","detail":"No database connection: connect() has not been called. Fix: Run gbrain init --supabase or gbrain init --url <connection_string>"}]}
```

`gbrain doctor` then reports:

```
[FAIL] minions_migration: MINIONS HALF-INSTALLED (partial migration: 0.29.1)
```

Schema phase A succeeds; phases B (`backfill_effective_date`) and C (`verify`) both fail with the same `connect() has not been called` error.

## Root cause

In `src/commands/migrations/v0_29_1.ts`, both `phaseBBackfill` (line ~43) and `phaseCVerify` (line ~78) do:

```ts
const cfg = loadConfig();
if (!cfg) throw new Error('No gbrain config; run `gbrain init` first.');
const engine = await createEngine(toEngineConfig(cfg));

// ... uses engine.executeRaw(...) ...
```

`createEngine()` instantiates the engine but never calls `engine.connect(config)`. `executeRaw` ultimately calls `getConnection()` in `src/core/db.ts`, which throws because the module-level `sql` is unset:

```ts
// src/core/db.ts:151
export function getConnection(): ReturnType<typeof postgres> {
  if (!sql) {
    throw new GBrainError(
      'No database connection',
      'connect() has not been called',
      'Run gbrain init --supabase or gbrain init --url <connection_string>',
    );
  }
  return sql;
}
```

Other v0.28.x orchestrators presumably initialize the connection via a shared CLI entrypoint that runs `connect()` before dispatching to the orchestrator. v0.29.1's `apply-migrations` path appears to skip that step for these phases (or the bare-engine pattern relies on a behavior that no longer auto-connects).

## Reproduction

1. Fresh Supabase Postgres project.
2. Migrate to v0.28.9 (or apply schema-only up through schema v44).
3. Pull v0.30.2 binary.
4. Run `gbrain apply-migrations --yes` — schema A succeeds, B + C fail as above.

## Local patch

Adding an explicit `await engine.connect(engineConfig)` in both phases fixes it:

```diff
   const cfg = loadConfig();
   if (!cfg) throw new Error('No gbrain config; run `gbrain init` first.');
-  const engine = await createEngine(toEngineConfig(cfg));
+  const engineConfig = toEngineConfig(cfg);
+  const engine = await createEngine(engineConfig);
+  await engine.connect(engineConfig);
```

After this, Phase B + C run, and (subject to a separate pooler-transaction issue I'll file separately) the migration completes.

## Environment

- gbrain v0.30.2 (master @ `c1e2a6d`)
- Bun v1.3.13
- Supabase Postgres via pgbouncer transaction-mode pooler (port 6543)
- macOS 25.3.0 (Darwin)

Happy to send a PR with the connect() fix if helpful.

---
title: >-
  Minions: schema default `max_stalled=1` makes SIGKILL-mid-flight jobs
  dead-letter on first stall
type: issue
slug: issue-219
createdAt: '2026-04-19T11:35:57Z'
number: 219
state: closed
labels: []
author: macbotmini-eng
assignees: []
comments: 1
created_at: '2026-04-19T11:35:57Z'
closed_at: '2026-05-10T03:34:21Z'
url: 'https://github.com/garrytan/gbrain/issues/219'
---
# Minions: schema default `max_stalled=1` makes SIGKILL-mid-flight jobs dead-letter on first stall

**State**: closed | **Labels**: none
**Author**: macbotmini-eng | **Comments**: 1

# Minions: schema default `max_stalled=1` makes SIGKILL-mid-flight jobs dead-letter on first stall

## Summary

The tweet announcing Minions claims "durability ∞ (SIGKILL mid-flight, 10/10 rescued)". In practice the shipped schema default prevents any rescue — a single stall on a default-submitted job goes straight to `dead` with `Attempts: 0/3 (started: 1)` and `Error: max stalled count exceeded`. No CLI flag exposes the knob, and `jobs smoke` does not exercise a SIGKILL, so the regression is invisible to any built-in verification.

## Evidence

### Schema

`max_stalled` is defaulted to `1` in all four schema sources:

- `src/schema.sql:259` — `max_stalled INTEGER NOT NULL DEFAULT 1,`
- `src/core/migrate.ts:105` — same
- `src/core/pglite-schema.ts:181` — same
- `src/core/schema-embedded.ts:263` — same

### Queue gate

`src/core/minions/queue.ts:658-672` (`handleStalled`):

```ts
// requeued: stalled_counter + 1 < max_stalled
// dead_lettered: stalled_counter + 1 >= max_stalled
```

With `max_stalled=1`, the first stall evaluates `0+1 < 1 = false` → skips requeue → takes the dead-letter branch.

### Input surface

`MinionJobInput` at `src/core/minions/types.ts:93-119` does not expose `max_stalled`. `queue.add` at `src/core/minions/queue.ts:125-144` never sets it. `src/commands/jobs.ts` has no `--max-stalled` flag (`grep -n "max-stalled\|maxStalled" src/commands/jobs.ts` returns nothing).

### `jobs smoke` scope

`src/commands/jobs.ts` (the `jobs smoke` branch around line 290) submits a single `noop` job and polls for completion. It does not exercise SIGKILL mid-flight and therefore never hits the stalled path.

## Reproduction

```bash
gbrain init   # Postgres or PGLite, both ship the same default
gbrain jobs submit sync --params '{}'
# capture the id printed (e.g. 9)
gbrain jobs work --concurrency 1 --queue default &
WORKER_PID=$!
sleep 2                    # let it claim
kill -9 $WORKER_PID        # SIGKILL mid-flight

# Start a fresh worker and wait past lockDuration (default 30s) + stalledInterval (default 30s)
gbrain jobs work --concurrency 1 --queue default &
NEW_PID=$!
sleep 75
kill $NEW_PID

gbrain jobs get 9
# Status: DEAD after 0 attempts
# Attempts: 0/3 (started: 1)
# Error: max stalled count exceeded
```

## Suggested fix

Any of:

1. **Raise the schema default.** Ship `DEFAULT 3` (or similar) across the four schema files so the happy path matches the advertised behaviour. Minimal diff; matches the "10/10 rescued" claim.
2. **Expose the knob.** Add `max_stalled?: number` to `MinionJobInput`, thread it through `queue.add`, and add `--max-stalled N` to `gbrain jobs submit`. Still leaves the default footgun unless (1) is also done.
3. **Harden `jobs smoke`.** Add a SIGKILL-rescue case so regressions in the stalled path are caught. Today a user can run `jobs smoke` + see `SMOKE PASS` and still have a queue that dead-letters every killed worker's in-flight job.

I'm running (1) + (3) locally. Happy to open a PR if that's useful.

## Environment

gbrain v0.12.3 (commit `013b348` on master). Reproduced on Postgres 15 via Supabase pooler.


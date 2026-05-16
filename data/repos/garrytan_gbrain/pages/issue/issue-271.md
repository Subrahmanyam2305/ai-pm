---
title: >-
  bun install postinstall spawns parallel `apply-migrations` that races any
  in-flight migration run
type: issue
slug: issue-271
createdAt: '2026-04-20T17:38:01Z'
number: 271
state: closed
labels: []
author: notjbg
assignees: []
comments: 1
created_at: '2026-04-20T17:38:01Z'
closed_at: '2026-05-10T03:34:14Z'
url: 'https://github.com/garrytan/gbrain/issues/271'
---
# bun install postinstall spawns parallel `apply-migrations` that races any in-flight migration run

**State**: closed | **Labels**: none
**Author**: notjbg | **Comments**: 1

## Summary

The `postinstall` script in `package.json` runs `gbrain apply-migrations --yes --non-interactive` unconditionally. If `bun install` is invoked while another `apply-migrations` is already running (e.g. by the user, by a prior `gbrain upgrade`, or by a migration orchestrator that shells out), the two racing processes contend on DB advisory locks and one gets SIGTERM'd mid-orchestrator. The killed orchestrator leaves its migration marked `partial` in `~/.gbrain/migrations/completed.jsonl`, and recovery requires `--force-retry`.

## Observed today

Upgrading 0.12.0 → 0.13.1 on a 31k-page brain:

1. User ran `bun install` (after `git pull` to update source)
2. `bun install`'s postinstall fired `gbrain apply-migrations --yes --non-interactive` (PID_A)
3. PID_A reached v0.13.0 Phase A, which internally runs `gbrain init --migrate-only`
4. `gbrain init --migrate-only` acquires `pg_advisory_lock(42)` in `initSchema()`
5. Meanwhile, the user also ran `gbrain apply-migrations --yes` in the foreground to monitor progress (PID_B)
6. PID_B hit the same advisory lock, waited, and one process (the longer-sleeping one) was killed with `SIGTERM`
7. Ledger captured: `Migration v0.13.0 reported status=failed. error: postinstall script from "gbrain" terminated by SIGTERM (Polite quit request)`

## Why the current postinstall is fragile

The postinstall hook is well-intentioned — auto-apply migrations when the binary updates. But:

- It has no lock/mutex with any other `apply-migrations` instance
- It has no way to detect "an apply-migrations is already running in this repo"
- It silently swallows failures (`2>/dev/null || true`), so users don't see the SIGTERM unless they read the ledger
- It races with `gbrain upgrade`'s own post-upgrade chain, which also calls `runApplyMigrations([--yes, --non-interactive])`

## Possible fixes

In decreasing order of preference:

1. **Advisory-lock gate in apply-migrations entrypoint.** `SELECT pg_try_advisory_lock(<different_id>)` at the top of the runner; if it fails, exit with a clear "another apply-migrations is running, skipping" message. Non-blocking. Cheapest fix.

2. **Process/file-based lock.** PID file at `~/.gbrain/migrations/.apply-migrations.lock`. Stale-lock detection via PID liveness check.

3. **Drop the postinstall entirely.** Move migration application to an explicit `gbrain upgrade` command. `bun install` alone shouldn't mutate user state. Users who want auto-apply can add a shell alias.

4. **Skip postinstall if invoked from within another gbrain process.** Inspect `process.env.GBRAIN_*` or parent PID for a signature. Fragile but minimal.

## Reproduction

```bash
# Terminal 1
gbrain apply-migrations --yes

# Terminal 2 (while Terminal 1 is mid-orchestrator)
cd ~/.bun/install/global/node_modules/gbrain
bun install  # fires postinstall → apply-migrations → races Terminal 1
```

Both will contend on the DB advisory lock and one will get SIGTERM'd.

## Workaround

Kill the orphan `bash -c "gbrain --version ... apply-migrations --non-interactive"` process before re-running. After today's apply-migrations fiasco, `gbrain apply-migrations --force-retry <version>` is also needed to clear the wedge.

Happy to take a swing at option 1 (advisory lock in the runner) if it's wanted.

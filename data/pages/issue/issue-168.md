---
title: >-
  Autopilot exits after 5 consecutive cycle failures — too aggressive for
  transient pg events
type: issue
slug: issue-168
createdAt: '2026-04-17T03:20:57Z'
number: 168
state: closed
labels: []
author: notjbg
assignees: []
comments: 1
created_at: '2026-04-17T03:20:57Z'
closed_at: '2026-05-10T03:34:29Z'
url: 'https://github.com/garrytan/gbrain/issues/168'
---
# Autopilot exits after 5 consecutive cycle failures — too aggressive for transient pg events

**State**: closed | **Labels**: none
**Author**: notjbg | **Comments**: 1

## Environment

- gbrain 0.10.1, Postgres engine on Supabase, launchd-installed autopilot

## Location

`src/commands/autopilot.ts:144-152`:

```ts
if (cycleOk) {
  consecutiveErrors = 0;
} else {
  consecutiveErrors++;
  if (consecutiveErrors >= 5) {
    console.error('5 consecutive cycle failures. Stopping autopilot.');
    process.exit(1);
  }
}
```

## Problem

A single transient Postgres event (pgbouncer reset, Supabase minor version upgrade, network blip) reliably trips the threshold — especially when stacked with #167 (which makes every degraded cycle fail end-to-end, not just one step). The blunt exit:

- Drops any in-progress embed batch
- Resets the adaptive cycle interval back to the base value on every restart
- Masks slower-burn issues: operators see "autopilot is running" in `launchctl list` even though the process has been force-restarted many times inside a single day

## Suggested fix

- Expose `--max-consecutive-errors` (default could reasonably rise to ~20)
- Add exponential backoff between failing cycles instead of fail-fast-then-exit
- On daemon start, log a distinct line (e.g. `Autopilot (re)starting — prior exit code: N`) so operators can tell a crash-recovery from a clean start from logs alone

Happy to open a PR.

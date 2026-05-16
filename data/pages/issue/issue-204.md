---
title: >-
  autopilot: graceful shutdown waits full cycle interval due to non-cancelable
  setTimeout
type: issue
slug: issue-204
createdAt: '2026-04-18T17:32:32Z'
number: 204
state: closed
labels: []
author: jamebobob
assignees: []
comments: 1
created_at: '2026-04-18T17:32:32Z'
closed_at: '2026-05-10T03:34:34Z'
url: 'https://github.com/garrytan/gbrain/issues/204'
---
# autopilot: graceful shutdown waits full cycle interval due to non-cancelable setTimeout

**State**: closed | **Labels**: none
**Author**: jamebobob | **Comments**: 1

Running `gbrain autopilot` under a systemd user unit. Kept finding stale lockfiles at `~/.gbrain/autopilot.lock` after restarts and eventually traced it to how the daemon handles shutdown.

The loop:

```ts
while (!stopping) {
  // ... do work ...
  await new Promise(r => setTimeout(r, interval * 1000));
}
```

SIGTERM handler sets `stopping = true`, but the check doesn't fire until the current sleep resolves. Adaptive cycles are 60-600s, so a graceful shutdown can take up to the current interval. With systemd's default `TimeoutStopSec=90`, SIGKILL lands before the loop ever sees `stopping`, the `process.on('exit', cleanup)` hook never runs, and the lockfile sticks around.

Impact:
- Systemd restarts are SIGKILL-driven rather than graceful.
- Next invocation waits out the lock-age check or needs a manual `rm -f`.
- Our workaround is `TimeoutStopSec=200` in the unit file, which covers the common ~150s cycle but not the 600s worst case.

One way to fix it is to make the sleep cancelable with AbortController:

```ts
function sleepCancelable(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new Error('aborted'));
    }, { once: true });
  });
}

const abortController = new AbortController();
const sigHandler = (sig: string) => {
  stopping = true;
  console.log(`Autopilot stopping (${sig}).`);
  abortController.abort();
};
process.on('SIGTERM', () => sigHandler('SIGTERM'));
process.on('SIGINT', () => sigHandler('SIGINT'));

try {
  await sleepCancelable(interval * 1000, abortController.signal);
} catch (e) {
  if (!(e instanceof Error) || e.message !== 'aborted') throw e;
  // loop exits via stopping check on next iteration
}
```

Commit `ec0556a` on `garrytan/minions-jobs` adds async shutdown scaffolding to autopilot but keeps the `setTimeout(r, 35_000)` pattern on a secondary sleep, so the same class of stall would persist there too.

For anyone hitting this under systemd in the meantime: set `TimeoutStopSec` at least as large as your observed max cycle. Theoretical ceiling is 600s so `650` is a safe upper bound. If the health score sits mid-range, cycles typically max around 150s, so `200` is a reasonable floor. Also `KillMode=mixed` and `Restart=on-failure` for supervision.

Can take a crack at a PR with the AbortController wrapper if you'd like.


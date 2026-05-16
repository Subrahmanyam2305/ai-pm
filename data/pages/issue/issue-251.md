---
title: 'Bug: PGLite stale lock directory after SIGKILL/OOM prevents reconnection'
type: issue
slug: issue-251
createdAt: '2026-04-20T13:25:12Z'
number: 251
state: closed
labels: []
author: lrawnsley
assignees: []
comments: 1
created_at: '2026-04-20T13:25:12Z'
closed_at: '2026-05-10T03:34:36Z'
url: 'https://github.com/garrytan/gbrain/issues/251'
---
# Bug: PGLite stale lock directory after SIGKILL/OOM prevents reconnection

**State**: closed | **Labels**: none
**Author**: lrawnsley | **Comments**: 1

## Description

When a GBrain process is killed via SIGKILL or crashes due to OOM, the advisory lock directory (`brain.pglite/.gbrain-lock/`) is not cleaned up. Subsequent GBrain processes cannot acquire the lock and fail to start, requiring manual `rm -rf` of the lock directory.

## Steps to Reproduce

1. Run `gbrain embed --stale` (which can take minutes and use significant memory)
2. Kill the process with SIGKILL (or let OOM killer terminate it)
3. Attempt to run any GBrain CLI command: `gbrain stats`
4. Observe error: "Could not acquire PGLite lock" (times out after 30s)

## Expected Behavior

GBrain should detect and clean up stale locks automatically so a new process can start after an unclean shutdown.

## Actual Behavior

The lock detection code in `pglite-lock.ts` checks if the locking process is still alive (`process.kill(pid, 0)`) and has a `STALE_THRESHOLD_MS = 5 * 60 * 1000` (5-minute) timeout. However:

1. After a SIGKILL, the PID may no longer exist, and the stale lock detection *should* clean it up — but the `rmSync(lockDir, { recursive: true, force: true })` can race with a concurrent lock attempt
2. In practice, the 30-second acquire timeout (`timeoutMs`) may expire before the 5-minute stale threshold is reached if the user runs a quick CLI command shortly after the crash
3. The lock directory itself (`mkdir`-based) can remain in a state where removal fails silently, requiring manual intervention

The most common failure mode: process A is killed → lock dir remains → process B tries to start → PID in lock file is dead → stale detection fires → `rmSync` appears to succeed → but `mkdirSync(lockDir, { recursive: false })` fails because the directory still exists (race or permissions) → process B loops and times out.

## Manual Fix

```bash
rm -rf ~/.gbrain/brain.pglite/.gbrain-lock/
```

## Suggested Fixes

1. **Lower the stale threshold** when the PID is confirmed dead: if `isProcessAlive(pid)` returns false, remove the lock immediately (don't wait for `STALE_THRESHOLD_MS`)
2. **Add a `--force-unlock` CLI flag**: allow `gbrain stats --force-unlock` to clear the lock explicitly
3. **Use a lock file (not directory)**: use `fs.open(lockPath, "wx")` which is also atomic but easier to clean up — a regular file is simpler to remove than a directory with contents
4. **Add PID validation on acquisition**: before waiting, immediately clear dead-PID locks rather than looping

## Environment

- GBrain branch: `zero-openai-stack`
- OS: macOS / Linux
- Engine: PGLite (WASM)
- Machine: i7-8700B, 32GB RAM (OOM happens when `GBRAIN_EMBED_CONCURRENCY` > 2)

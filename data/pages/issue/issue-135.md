---
title: >-
  autopilot --install generates broken wrapper script (process.execPath returns
  bun, not gbrain)
type: issue
slug: issue-135
createdAt: '2026-04-15T17:12:14Z'
number: 135
state: closed
labels: []
author: crumeb
assignees: []
comments: 2
created_at: '2026-04-15T17:12:14Z'
closed_at: '2026-04-15T17:36:52Z'
url: 'https://github.com/garrytan/gbrain/issues/135'
---
# autopilot --install generates broken wrapper script (process.execPath returns bun, not gbrain)

**State**: closed | **Labels**: none
**Author**: crumeb | **Comments**: 2

## Summary

`gbrain autopilot --install` writes a wrapper script that cannot execute because it calls `bun autopilot` instead of `gbrain autopilot`. Every launchd-triggered run fails with `Script not found "autopilot"`, and with `KeepAlive=true` the service thrashes on restart.

## Version

- gbrain 0.10.1 (commit `b7e3005`)
- macOS 25.4.0 (Darwin)
- bun 1.3.11 (installed via Homebrew: `/opt/homebrew/bin/bun`)

## Repro

```bash
bun install -g "github:garrytan/gbrain#master"
gbrain autopilot --install --repo /path/to/brain
launchctl list | grep gbrain     # status code != 0
cat ~/.gbrain/autopilot.err      # "error: Script not found \"autopilot\""
```

## Root cause

`src/commands/autopilot.ts:179`:

```ts
const gbrainPath = process.execPath;  // ← returns bun's path, not gbrain's
// ...
exec '${safeGbrainPath}' autopilot --repo '${safeRepoPath}'
```

`process.execPath` resolves to the bun interpreter (e.g. `/opt/homebrew/Cellar/bun/1.3.11/bin/bun`), not the gbrain launcher. The generated wrapper becomes:

```bash
exec '/opt/homebrew/Cellar/bun/1.3.11/bin/bun' autopilot --repo '/...'
```

which tells bun to run a script named `autopilot`, which doesn't exist.

A secondary problem: even if the path were right, launchd runs jobs with an empty PATH. The gbrain CLI's `#!/usr/bin/env bun` shebang then fails with `env: bun: No such file or directory` because bun isn't on PATH in the launchd context. Sourcing `~/.zshrc` in the wrapper doesn't fix this reliably.

## Proposed fix

Two changes to the wrapper generation in `installDaemon`:

1. Resolve the gbrain launcher path rather than using `process.execPath`. Candidates: the symlink at `$BUN_INSTALL/bin/gbrain` (or `~/.bun/bin/gbrain`), or — most robust — invoke bun explicitly against the CLI entry point: `bun run <gbrain-package>/src/cli.ts autopilot ...`.

2. Export a PATH in the wrapper that guarantees the gbrain shebang can resolve `bun`:

```bash
export PATH="$HOME/.bun/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
exec "$HOME/.bun/bin/gbrain" autopilot --repo '...'
```

## Local workaround

After `--install`, patch `~/.gbrain/autopilot-run.sh` manually to the above form, then `launchctl unload && load` the plist. Also clear `~/.gbrain/autopilot.lock` if a stale PID file exists (a dead instance's lock isn't reclaimed by the `--install`-spawned successor because the freshness check doesn't verify PID liveness — possibly a second issue worth addressing).

## Severity

Medium. `--install` is advertised as "one command, brain maintains itself forever" in the v0.10.1 CHANGELOG, but on a fresh install it silently produces a broken daemon that thrashes indefinitely. Users only notice when they check the error log.

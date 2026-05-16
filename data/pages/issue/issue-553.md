---
title: Diagnose Bun compiled GBrain binary exit 137 on M5
type: issue
slug: issue-553
createdAt: '2026-05-01T10:00:32Z'
number: 553
state: open
labels: []
author: RogerGimbel
assignees: []
comments: 0
created_at: '2026-05-01T10:00:32Z'
url: 'https://github.com/garrytan/gbrain/issues/553'
---
# Diagnose Bun compiled GBrain binary exit 137 on M5

**State**: open | **Labels**: none
**Author**: RogerGimbel | **Comments**: 0

## Bug Description
The compiled Bun GBrain executable is killed immediately on Roger's M5 MacBook Pro. Source-mode CLI works, but the compiled binary cannot even print version.

## Steps to Reproduce
1. From `/Users/rogergimbel/Projects/gbrain`, build the compiled CLI:
   ```bash
   bun run build
   ```
2. Run:
   ```bash
   ./bin/gbrain --version
   ```

## Expected Behavior
The compiled executable should start and print the GBrain CLI version, matching source-mode behavior:

```bash
bun src/cli.ts --version
# gbrain 0.10.1
```

## Actual Behavior
The compiled executable is killed by the OS/runtime:

```text
Killed: 9
exit 137
```

Observed command output during the Step 6 GBrain upgrade:

```text
bun version: 1.3.12
source CLI version: gbrain 0.10.1
compiled binary: exit 137
```

## Environment
- Machine: Roger's M5 MacBook Pro
- Bun: `1.3.12`
- Repo: `RogerGimbel/gbrain`
- Branch when observed: `roger/gbrain-v019-staged-port-2026-04-23`
- Known-good source-mode GBrain commit: `1371730 feat: promote reviewed dream packets`
- Build script: `bun build --compile --outfile bin/gbrain src/cli.ts`

## Current Workaround
Use source-mode CLI:

```bash
bun src/cli.ts <command>
```

Do not rely on:

```bash
./bin/gbrain <command>
```

## Impact
Not blocking current Step 6 work because source-mode CLI is healthy, but it blocks packaging/release/daemon/launchd/cron/MCP-wrapper usage that depends on `./bin/gbrain`.

## Notes
Keep this separate from the dream-synthesis Step 6 implementation lane. This is a packaging/runtime bug, not a blocker for guarded source-mode promotion tooling.


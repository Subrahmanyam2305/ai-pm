---
title: 'postinstall: Permission denied on gbrain binary after bun install'
type: issue
slug: issue-388
createdAt: '2026-04-24T06:06:42Z'
number: 388
state: closed
labels: []
author: papiofficial
assignees: []
comments: 2
created_at: '2026-04-24T06:06:42Z'
closed_at: '2026-05-10T03:35:18Z'
url: 'https://github.com/garrytan/gbrain/issues/388'
---
# postinstall: Permission denied on gbrain binary after bun install

**State**: closed | **Labels**: none
**Author**: papiofficial | **Comments**: 2

## Bug Report

### Summary
After running `bun install` in the gbrain repo, the postinstall script fails with `Permission denied` on the gbrain binary.

### Steps to Reproduce
1. Clone gbrain repo
2. Run `bun install`
3. Observe postinstall output

### Error
```
/bin/bash: /Users/michael_claw/.bun/bin/gbrain: Permission denied
[gbrain] postinstall skipped. If installed via bun install -g github:...: run `gbrain doctor` and `gbrain apply-migrations --yes` manually.
```

### Expected Behavior
Postinstall should either set the executable bit on the binary automatically, or not fail with a permission error.

### Workaround
```bash
chmod +x ~/.bun/bin/gbrain
```

### Environment
- OS: macOS Darwin 25.3.0 arm64
- Bun: 1.3.12
- gbrain: v0.19.0

### Filed by
Peter Abilla (papiofficial) via OpenClaw agent

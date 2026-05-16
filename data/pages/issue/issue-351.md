---
title: >-
  Version drift: package.json.version stuck at 0.16.4 through v0.17.0 and
  v0.18.0 releases
type: issue
slug: issue-351
createdAt: '2026-04-23T02:55:21Z'
number: 351
state: closed
labels: []
author: shulmansj
assignees: []
comments: 1
created_at: '2026-04-23T02:55:21Z'
closed_at: '2026-05-10T03:34:23Z'
url: 'https://github.com/garrytan/gbrain/issues/351'
---
# Version drift: package.json.version stuck at 0.16.4 through v0.17.0 and v0.18.0 releases

**State**: closed | **Labels**: none
**Author**: shulmansj | **Comments**: 1

## Summary
`gbrain --version` reports `0.16.4` on `master` HEAD, even though the codebase has shipped two major releases since (`v0.17.0` dream/runCycle, `v0.18.0` multi-source brains).

## Root cause
`src/version.ts` imports `pkg.version` from `package.json`:

```ts
import pkg from '../package.json';
export const VERSION = pkg.version;
```

But `package.json.version` was last bumped in commit `dcd13dd` (v0.16.4, 2026-04-22). Commits `55ca498` (v0.17.0) and `90c5d93` (v0.18.0) did not touch `package.json`. The release bump step appears to have been dropped somewhere between v0.16.4 and v0.17.0.

## Three disagreeing sources of truth
| Source | Value |
| --- | --- |
| `package.json` "version" | `0.16.4` |
| `VERSION` file | `0.17.0` |
| HEAD commit subject | `v0.18.0 — multi-source brains (#337)` |

## Reproduce
```bash
git clone https://github.com/garrytan/gbrain.git && cd gbrain
bun install && bun link
gbrain --version   # prints: gbrain 0.16.4
cat VERSION        # prints: 0.17.0
git log -1 --format=%s   # prints: feat: v0.18.0 — multi-source brains ...
```

## Impact
Cosmetic only — runtime uses whatever code is checked out, migrations apply correctly, `gbrain doctor` reports schema v23 fine. But it breaks:
- `gbrain --version` output users rely on for support threads / bug reports
- Anyone grepping `package.json` to detect installed version (tooling, auto-update checks, etc.)
- The v0.17.0 migration doc (`skills/migrations/v0.17.0.md`) says *"`gbrain upgrade` chains to `gbrain apply-migrations`"* — if an agent checks `gbrain --version` to decide whether upgrade ran, it will loop.

## Suggested fixes
1. **Bump `package.json.version` to `0.18.0`** in a quick PR, and add a release-process check that `VERSION`, `package.json.version`, and the commit subject all agree before merge.
2. **Or** have `src/version.ts` read `VERSION` file at build time (single source of truth), so release cadence only has to touch one file.

Happy to open a PR for either approach if helpful.

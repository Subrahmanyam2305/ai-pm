---
title: check-update is blind on source-linked installs when origin/master is ahead
type: issue
slug: issue-302
createdAt: '2026-04-21T21:31:03Z'
number: 302
state: open
labels: []
author: alexputici
assignees: []
comments: 1
created_at: '2026-04-21T21:31:03Z'
url: 'https://github.com/garrytan/gbrain/issues/302'
---
# check-update is blind on source-linked installs when origin/master is ahead

**State**: open | **Labels**: none
**Author**: alexputici | **Comments**: 1

## Summary

On a source-linked GBrain install, `gbrain check-update --json` reports `update_available: false` with `error: "no_releases"`, even though the local checkout is behind `origin/master` and a newer upstream version exists.

This appears to come from two related behaviors:

1. `check-update` only checks GitHub Releases (`/releases/latest`)
2. `detectInstallMethod()` reports source-linked installs as `unknown`

That combination makes the canonical update-notification path fail on source installs.

## Verified repro

Environment:
- source-linked install from `/data/gbrain`
- local CLI version: `0.14.2`
- local HEAD: `b5fa3d0`
- remote `origin/master`: `ff10796`
- local is 2 commits behind remote

Remote commits not present locally:
- `7f156c8` feat: v0.15.0 llms.txt + llms-full.txt + AGENTS.md (#294)
- `ff10796` fix(wave): v0.15.1 - 4 hot issues + scope expansion (#248)

`gbrain check-update --json` output:

```json
{
  "current_version": "0.14.2",
  "current_source": "package-json",
  "latest_version": "",
  "update_available": false,
  "upgrade_command": "gbrain upgrade",
  "release_url": "",
  "changelog_diff": "",
  "published_at": "",
  "error": "no_releases"
}
```

## Why this looks wrong

For this install, an update does exist upstream, but `check-update` never reports it because it does not fall back to comparing the local checkout against the git remote when releases are absent.

This is not explained by the existing "minor/major only" rule, because `0.14.2 -> 0.15.1` should still qualify.

## Relevant code paths

- `src/commands/check-update.ts`
  - `fetchLatestRelease()` calls `https://api.github.com/repos/garrytan/gbrain/releases/latest`
  - if that returns nothing, command emits `error: "no_releases"`
  - no source-install fallback exists
- `src/commands/upgrade.ts`
  - `detectInstallMethod()` returns `unknown` for source-linked installs

## Expected behavior

One of these should happen for source-linked installs:

1. `check-update` detects a git-based/source install and compares local HEAD against `origin/master`, then reports an update when upstream is ahead, or
2. if git fallback is intentionally unsupported, `check-update` should clearly report that release-based detection is unavailable for source installs instead of implying there is no update.

Related: `detectInstallMethod()` should probably distinguish source-linked installs from truly unknown ones so upgrade guidance is accurate.

## Impact

The documented auto-update notification flow (`gbrain check-update --json`) becomes unreliable on source-linked installs, even when a real upstream update is available.


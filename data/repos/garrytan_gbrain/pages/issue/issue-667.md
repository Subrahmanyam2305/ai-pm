---
title: autopilot status reports installed=false for systemd user service
type: issue
slug: issue-667
createdAt: '2026-05-06T07:33:42Z'
number: 667
state: open
labels: []
author: shandutta
assignees: []
comments: 0
created_at: '2026-05-06T07:33:42Z'
url: 'https://github.com/garrytan/gbrain/issues/667'
---
# autopilot status reports installed=false for systemd user service

**State**: open | **Labels**: none
**Author**: shandutta | **Comments**: 0

## Bug Description

`gbrain autopilot --status --json` reports `installed:false` on Linux when autopilot is installed and running as a systemd user service.

This makes a canonical Linux install look unmanaged even though `gbrain-autopilot.service` is enabled and active.

## Steps to Reproduce

On a Linux host with systemd user services:

1. Install autopilot with the canonical systemd path, for example `gbrain autopilot --install --repo /path/to/brain`.
2. Verify systemd owns the service:
   - `systemctl --user is-enabled gbrain-autopilot.service`
   - `systemctl --user is-active gbrain-autopilot.service`
3. Run:
   - `gbrain autopilot --status --json`

## Expected Behavior

Status should report installed when the systemd user unit exists, is enabled, or is active. Ideally JSON should include enough detail to distinguish installation target and runtime state, for example:

```json
{"installed":true,"target":"systemd","active":true,"last_log":"..."}
```

## Actual Behavior

`gbrain autopilot --status --json` returns:

```json
{"installed":false,"last_log":"[cycle] score=81 elapsed=1s next=300s"}
```

The `last_log` is fresh because systemd is writing `~/.gbrain/autopilot.log`, but the installed flag is false.

## Root Cause

In `src/commands/autopilot.ts`, `showStatus()` checks:

- macOS: launchd plist
- non-macOS: crontab entries containing `gbrain autopilot`

It does not check Linux systemd user units, even though `installSystemd()` creates and enables `gbrain-autopilot.service`.

## Environment

- OS: Linux
- GBrain: `0.27.0`
- Install target: systemd user service

## Proposed Fix

Update `showStatus()` to detect Linux systemd installs by checking the systemd user unit before falling back to crontab detection. A minimal version would inspect:

- `~/.config/systemd/user/gbrain-autopilot.service`
- `systemctl --user is-enabled gbrain-autopilot.service`
- `systemctl --user is-active gbrain-autopilot.service`

This would make the status command align with the install path.

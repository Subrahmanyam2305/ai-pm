---
title: Reduce spurious doctor freshness warnings in fixture and test contexts
type: issue
slug: issue-1081
createdAt: '2026-05-16T15:43:25Z'
number: 1081
state: open
labels: []
author: shandutta
assignees: []
comments: 0
created_at: '2026-05-16T15:43:25Z'
url: 'https://github.com/garrytan/gbrain/issues/1081'
---
# Reduce spurious doctor freshness warnings in fixture and test contexts

**State**: open | **Labels**: none
**Author**: shandutta | **Comments**: 0

## Problem
Some doctor/sync checks emit noisy freshness or fixture warnings in normal development/test contexts. This can make it harder to distinguish real health issues from expected fixture behavior.

## Expected behavior
Doctor and sync freshness checks should avoid spurious warnings for valid fixture/test setups while preserving real warning coverage for stale or unsynced sources.

## Current downstream workaround
A local downstream patch tightens doctor freshness handling and adds fixture coverage so warnings only appear for actionable cases.

## Notes
This is separate from the existing systemd autopilot status issue and provider-helper routing issue; those are tracked elsewhere.


---
title: 'feat: v0.9.0 migration tells agents to swap scripts for built-in commands'
type: commit
tags:
  - commit
---
# feat: v0.9.0 migration tells agents to swap scripts for built-in commands

**Author**: Garry Tan
**Date**: 2026-04-12T07:26:30Z
**SHA**: d798d81462d421545f000d3788ca046c795e1199


Migration file now:
- Lists all 5 new deterministic commands with usage examples
- Includes a script-to-command replacement table (old -> new)
- Tells the agent to find custom script references in AGENTS.md,
  skills, and cron jobs and replace with gbrain commands
- Adds recommended cron jobs for daily backlink fix + weekly lint
- References the Thin Harness, Fat Skills thread

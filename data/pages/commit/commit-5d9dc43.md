---
title: >-
  v0.22.10 fix: autopilot-cycle handler forwards job.data.phases to runCycle
  (#521)
type: commit
slug: commit-5d9dc43
createdAt: '2026-04-30T05:13:05Z'
sha: 5d9dc4393edb710f27bca1c616d58ef8de32a82e
short_sha: 5d9dc43
author: garrytan
date: '2026-04-30T05:13:05Z'
message: >-
  v0.22.10 fix: autopilot-cycle handler forwards job.data.phases to runCycle
  (#521)


  * fix: autopilot-cycle handler forwards job.data.phases to runCycle


  The autopilot-cycle handler always ran ALL_PHASES regardless of job data.

  This caused production stalls when the embed phase had a large backlog

  (17K+ stale chunks) that exceeded the 30-minute job timeout. Every 5-min

  cycle would start, hit the embed wall, stall, and get force-killed —

  creating an infinite stall loop that kept the queue perpetually unhealthy.


  The fix validates job.data.phases against ALL_PHASES (preventing injection)

  and forwards the selected phases to runCycle(). Callers can now submit

  fast cycles (lint+backlinks+sync+extract) on a 5-min cron and run embed

  separately with a longer timeout during off-peak hours.


  If phases is omitted, not an array, or filters to empty, behavior is

  unchanged (all phases run).


  Tests: 4 new cases covering phase restriction, invalid name filtering,

  empty array fallback, and non-array type safety.


  * test: widen autopilot-cycle handler-block window for phases-passthrough


  The regression guard sliced the first 500 chars after
  `worker.register('autopilot-cycle'`

  and asserted `signal: job.signal` was present. The phase-validation block
  added in

  787ec7de pushed the signal arg past that boundary, so CI test shard 3 failed
  even

  though the handler still propagates the signal correctly. Bump the window to
  2000.


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  * chore: bump version and changelog (v0.22.10)


  Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>


  * docs: sync release notes for v0.22.10


  Note autopilot-cycle phases passthrough fix on the src/commands/jobs.ts

  key-files annotation so future readers know the handler honors

  job.data.phases (validated against ALL_PHASES) as of v0.22.10.


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  * chore: regenerate llms-full.txt for v0.22.10 CLAUDE.md update


  Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>


  ---------


  Co-authored-by: Wintermute <wintermute@garrytan.com>

  Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/5d9dc4393edb710f27bca1c616d58ef8de32a82e
---
# v0.22.10 fix: autopilot-cycle handler forwards job.data.phases to runCycle (#521)

**Author**: Garry Tan
**Date**: 2026-04-30T05:13:05Z
**SHA**: 5d9dc4393edb710f27bca1c616d58ef8de32a82e


* fix: autopilot-cycle handler forwards job.data.phases to runCycle

The autopilot-cycle handler always ran ALL_PHASES regardless of job data.
This caused production stalls when the embed phase had a large backlog
(17K+ stale chunks) that exceeded the 30-minute job timeout. Every 5-min
cycle would start, hit the embed wall, stall, and get force-killed —
creating an infinite stall loop that kept the queue perpetually unhealthy.

The fix validates job.data.phases against ALL_PHASES (preventing injection)
and forwards the selected phases to runCycle(). Callers can now submit
fast cycles (lint+backlinks+sync+extract) on a 5-min cron and run embed
separately with a longer timeout during off-peak hours.

If phases is omitted, not an array, or filters to empty, behavior is
unchanged (all phases run).

Tests: 4 new cases covering phase restriction, invalid name filtering,
empty array fallback, and non-array type safety.

* test: widen autopilot-cycle handler-block window for phases-passthrough

The regression guard sliced the first 500 chars after `worker.register('autopilot-cycle'`
and asserted `signal: job.signal` was present. The phase-validation block added in
787ec7de pushed the signal arg past that boundary, so CI test shard 3 failed even
though the handler still propagates the signal correctly. Bump the window to 2000.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* chore: bump version and changelog (v0.22.10)

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

* docs: sync release notes for v0.22.10

Note autopilot-cycle phases passthrough fix on the src/commands/jobs.ts
key-files annotation so future readers know the handler honors
job.data.phases (validated against ALL_PHASES) as of v0.22.10.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* chore: regenerate llms-full.txt for v0.22.10 CLAUDE.md update

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

---------

Co-authored-by: Wintermute <wintermute@garrytan.com>
Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

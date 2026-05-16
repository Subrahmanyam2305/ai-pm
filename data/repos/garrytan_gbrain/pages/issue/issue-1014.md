---
title: >-
  feat: --lock-duration flag on `gbrain jobs work` to tune the wall-clock
  dead-letter cap
type: issue
slug: issue-1014
createdAt: '2026-05-15T07:46:30Z'
number: 1014
state: open
labels: []
author: ethanbeard
assignees: []
comments: 0
created_at: '2026-05-15T07:46:30Z'
url: 'https://github.com/garrytan/gbrain/issues/1014'
---
# feat: --lock-duration flag on `gbrain jobs work` to tune the wall-clock dead-letter cap

**State**: open | **Labels**: none
**Author**: ethanbeard | **Comments**: 0

## Problem

The DB-side wall-clock detector in `handleWallClockTimeouts` uses `lockDuration` as a multiplier for the dead-letter threshold for jobs that don't set `timeout_ms` explicitly:

```sql
EXTRACT(EPOCH FROM (now() - started_at)) * 1000 >
  CASE WHEN timeout_ms IS NOT NULL THEN timeout_ms * 2
       ELSE lockDurationMs * 2 * GREATEST(max_stalled, 1) END
```

At gbrain defaults (`lockDuration=30000`, `max_stalled=3`) that cap is **180s = 3 minutes**, and `gbrain jobs work` doesn't expose either `--lock-duration` or a `GBRAIN_*` env var to bump it.

In practice this is too tight for heavy `claude --print` collector jobs (vision-heavy PDF extraction, multi-page bundle scrapes, orchestrators that fan out serially). On my queue, the slow-tail of successful jobs runs 125-167s — operating with literal seconds of headroom against the cap. Across one overnight cycle I had 7 collector jobs dead-letter with `attempts_made=0` and `error_text='wall-clock timeout exceeded'`. Since wall-clock kills go straight to `status='dead'` (no retry path — they don't increment `attempts_made`), the work is lost; the only recovery is whatever the cron's next fire happens to pick back up.

The workaround today is per-job `timeout_ms` at submit time, but that means touching every job submitter (~10 cron scripts across multiple sibling repos) and remembering to do it for any new wrapper. An operator-side global lever is the right hammer.

## Proposed fix

Add `--lock-duration MS` to `gbrain jobs work`, validated identically to `--health-interval` (positive integer milliseconds, reject suspicious sub-1000ms values that read as unit-confusion typos). Pass through to the existing `MinionWorker` constructor option that's already accepted (`opts?.lockDuration ?? 30000` in `worker.ts`). Startup banner mentions the active value.

```
gbrain jobs work --concurrency 4 --lock-duration 90000
```

Cap then becomes 90s × 2 × 3 = 540s = 9 minutes for non-`timeout_ms` jobs; lock-renewal correctness unchanged.

## Local patch

I have a working local patch (one commit, +35 / -2 in `src/commands/jobs.ts`) running in production for the last hour with `--lock-duration 90000`. Banner reports correctly, validation errors fire on bad input, dead-letter rate dropped to zero overnight.

Happy to open a PR if the shape is welcome — or if you'd prefer a different flag name (`--lock-ttl`?), an env var (`GBRAIN_LOCK_DURATION`?), or to expose `--max-stalled` instead since it's the third multiplier, let me know and I'll re-shape before submitting.

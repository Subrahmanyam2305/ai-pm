---
title: >-
  gbrain dream sync phase crashes with socket.write null on Supabase pooler at
  94% — PR #211 fixes this, please merge
type: issue
slug: issue-533
createdAt: '2026-04-30T14:43:03Z'
number: 533
state: closed
labels: []
author: notjbg
assignees: []
comments: 1
created_at: '2026-04-30T14:43:03Z'
closed_at: '2026-05-10T03:34:17Z'
url: 'https://github.com/garrytan/gbrain/issues/533'
---
# gbrain dream sync phase crashes with socket.write null on Supabase pooler at 94% — PR #211 fixes this, please merge

**State**: closed | **Labels**: none
**Author**: notjbg | **Comments**: 1

## Summary

`gbrain dream` Phase 3 (sync) crashed overnight on a Supabase-backed brain at 11,159 / 11,801 files (94%) with the exact signature already documented and fixed by **#211**. Filing this issue to surface fresh production evidence and request that #211 be reviewed/merged — it has been open since 2026-04-19 with no maintainer activity.

## Environment

- gbrain `0.22.9`
- Bun `1.3.13`
- macOS arm64 (M2 Pro, 16 GB)
- Supabase Postgres `17.6`, PgBouncer transaction-mode pooler (port `6543`)
- 11,801 files in vault, OpenAI `text-embedding-3-small`
- Autopilot daemon (`com.gbrain.autopilot` launchd KeepAlive) + nightly `gbrain dream` via cron at 23:13 PT

## Crash

```
[sync.imports] 11158/11801 (94%) sources/imessage/group-infiniti-jest-2024.md
  Warning: skipped sources/imessage/group-infiniti-jest-2025.md:
    write CONNECTION_CLOSED aws-1-us-west-1.pooler.supabase.com:6543
[sync.imports] 11159/11801 (94%) sources/imessage/group-infiniti-jest-2025.md
250 |     nextWriteTimer === null && (nextWriteTimer = setImmediate(nextWrite))
251 |     return true
252 |   }
253 |
254 |   function nextWrite(fn) {
255 |     const x = socket.write(chunk, fn)
                    ^
TypeError: null is not an object (evaluating 'socket.write')
      at nextWrite (.../node_modules/gbrain/node_modules/postgres/src/connection.js:255:15)

Bun v1.3.13 (macOS arm64)
[2026-04-30 01:06:06] WARN: gbrain dream exited with code 1
```

This matches **#211** verbatim — Supavisor reaping idle DB connections during the OpenAI embedding wait, killing the entire import.

## Why this is worth merging now (beyond what #211 already says)

**v0.22.13 parallel sync (#490) likely amplifies this bug.** With multiple concurrent imports each holding a DB connection idle during their embedding round-trip, the per-cycle probability of *at least one* connection being reaped scales linearly with concurrency. We started seeing this crash ~nightly only after upgrading into the 0.22.x line; brains on older serial-import versions were stable on the same Supabase setup.

**Real-world frequency.** With autopilot running every 5 min and a nightly `gbrain dream` cycle, this crash has fired roughly 1× per night against an 11.8K-file brain since 0.22.9. Matches the "every ~5 min of real work" prediction in #211's description.

**Failure mode is not graceful.** The crash exits non-zero and tears down the whole `dream` cycle mid-flight — `extract`, `embed`, `orphans` phases never run. Phase 1 (enrichment, ~$6 of Sonnet 4.6 spend) had already committed. This means the user paid for LLM work whose downstream materialization depends on a sync phase that dies before finishing.

**Workaround is unsatisfying.** Autopilot's 5-min sync re-tries do gradually catch up on missed files, but each new attempt is also subject to the same pooler-reap race, so partial-progress accumulates probabilistically rather than deterministically.

## Ask

Please review and merge **#211** (Supabase import resilience — keepalive + batch hash preload). The fix is small, well-scoped (3 lines of postgres.js options + a per-file retry wrapper), and the failure mode it addresses is load-bearing for any Supabase-backed brain ≥ 10K files.

Happy to test a maintainer-built branch end-to-end against the affected brain if useful — can confirm whether the patch lands the patient on a real 11.8K-file vault doing nightly autopilot cycles.

## Related

- PR #211 — fix exists here
- #163 — adjacent autopilot embed/health failure (different symptom, same underlying connection-management area)
- #164 — autopilot reconnect path (PR #465 in flight)


---
title: 'autopilot: embed --stale iterates every page even when coverage is 100%'
type: issue
slug: issue-161
createdAt: '2026-04-16T19:02:58Z'
number: 161
state: closed
labels: []
author: notjbg
assignees: []
comments: 1
created_at: '2026-04-16T19:02:58Z'
closed_at: '2026-05-10T03:34:28Z'
url: 'https://github.com/garrytan/gbrain/issues/161'
---
# autopilot: embed --stale iterates every page even when coverage is 100%

**State**: closed | **Labels**: none
**Author**: notjbg | **Comments**: 1

## Environment
- gbrain 0.10.1
- Engine: Postgres (Supabase)
- Brain: ~31k pages / ~80k chunks, 100% embed coverage per `gbrain doctor`
- Platform: macOS, Bun runtime (autopilot via launchd)

## Symptom
Every autopilot cycle, the embed step prints progress for all 31,139 pages even though none need re-embedding:

```
1/31139 pages, 0 chunks embedded
2/31139 pages, 0 chunks embedded
…
31139/31139 pages, 0 chunks embedded
```

`gbrain doctor --json` simultaneously reports:
```json
{"name":"embeddings","status":"ok","message":"100% coverage, 25 missing"}
```

So `runEmbed(engine, ['--stale'])` is doing a full scan instead of filtering to chunks with `embedded_at IS NULL` (or pages with no chunks) at the SQL layer.

## Impact
- Wastes a full cycle's compute walking the entire brain with nothing to do.
- Triggers the pooler exhaustion bug (#to-be-filed) because each page may open a connection.
- Hides real embedding work behind noise in the log.

## Expected
`gbrain embed --stale` returns immediately (or in O(stale)) when the set of stale chunks is empty / small, via a `WHERE embedded_at IS NULL` SQL filter.

## Reproduction
1. Postgres-backed brain with 100% embed coverage.
2. `gbrain embed --stale` — observe full page walk in stdout.

## Relevant files
- `src/commands/embed.ts` (or whichever module handles `--stale`)
- `src/commands/autopilot.ts:120-124` (invocation site)

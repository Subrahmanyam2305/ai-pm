---
title: >-
  autopilot: embed step exhausts Supabase pooler with 'Max client connections
  reached'
type: issue
slug: issue-162
createdAt: '2026-04-16T19:03:13Z'
number: 162
state: closed
labels: []
author: notjbg
assignees: []
comments: 1
created_at: '2026-04-16T19:03:13Z'
closed_at: '2026-05-10T03:34:26Z'
url: 'https://github.com/garrytan/gbrain/issues/162'
---
# autopilot: embed step exhausts Supabase pooler with 'Max client connections reached'

**State**: closed | **Labels**: none
**Author**: notjbg | **Comments**: 1

## Environment
- gbrain 0.10.1
- Engine: Postgres (Supabase `aws-1-us-west-1.pooler.supabase.com:5432`)
- Brain: ~31k pages / ~80k chunks
- Platform: macOS, Bun runtime (autopilot via launchd)

## Symptom
Every autopilot cycle, once the embed pass runs for a while, Supabase's transaction pooler starts rejecting connections:

```
[2026-04-16T17:31:34] [embed] ERROR: Max client connections reached
[2026-04-16T18:16:13] [embed] ERROR: Max client connections reached
```

Counted 7 such errors across a few hours of autopilot cycles.

This happens even though the per-page work is \"0 chunks embedded\" (see related issue on `--stale` doing a full scan). Each iteration appears to acquire a new client rather than reusing a pooled connection, so a full walk of 31k pages saturates the pooler cap (~60 on Supabase free tier / ~200 paid).

## Impact
- Cycle marked failed; after 5 consecutive failures autopilot self-terminates (\"5 consecutive cycle failures. Stopping autopilot.\").
- Bleeds into other sessions on the same pooler (CLI operations temporarily fail).

## Expected
Embed acquires one (or a small bounded number of) pooled client(s) for the whole pass and releases when done.

## Reproduction
1. Postgres-backed brain on Supabase pooler, ~30k+ pages.
2. Let autopilot run; watch `~/.gbrain/autopilot.log` — errors appear within minutes.

## Relevant files
- `src/commands/embed.ts` — client lifecycle during the embed pass
- `src/core/postgres-engine.ts` — connection management

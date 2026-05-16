---
title: >-
  `prepared statement "xyz" does not exist` errors under Supabase pooler
  (pgbouncer)
type: issue
slug: issue-169
createdAt: '2026-04-17T03:21:05Z'
number: 169
state: closed
labels: []
author: notjbg
assignees: []
comments: 1
created_at: '2026-04-17T03:21:05Z'
closed_at: '2026-05-10T03:34:30Z'
url: 'https://github.com/garrytan/gbrain/issues/169'
---
# `prepared statement "xyz" does not exist` errors under Supabase pooler (pgbouncer)

**State**: closed | **Labels**: none
**Author**: notjbg | **Comments**: 1

## Environment

- gbrain 0.10.1, Postgres engine
- `DATABASE_URL` points at a Supabase pooled connection (pgbouncer, transaction mode)

## Symptom

Intermittent but recurrent embed failures in `~/.gbrain/autopilot.err`:

```
[2026-04-16T19:19:14] [embed] ERROR: prepared statement "r4cnqn3v9no2" does not exist
[2026-04-16T20:47:06] [embed] ERROR: prepared statement "rdp6n944ol6" does not exist
[2026-04-17T01:23:30] [embed] ERROR: prepared statement "bwlyiwdolg59" does not exist
```

Each one silently drops the page being embedded and the autopilot continues, so the failure doesn't surface — but it does measurably reduce embed throughput and can leave specific pages un-embedded on busy days.

## Root cause

Supabase's pooled endpoint runs pgbouncer in transaction-pooling mode, which invalidates server-side prepared statements on every connection release. `postgres.js` caches prepared statements per client; after a pool reset, the cached handles are stale and the next query fails with `prepared statement "xyz" does not exist`.

This is a known incompatibility pattern between `postgres.js`'s default prepared-statement cache and pgbouncer transaction pooling.

## Suggested fix

In `src/core/postgres-engine.ts:37-42`, disable prepared statements when the URL looks pooled:

```ts
const isPooler = /pooler\.supabase\.com|pgbouncer/i.test(url);
this._sql = postgres(url, {
  max: config.poolSize,
  idle_timeout: 20,
  connect_timeout: 10,
  prepare: !isPooler,
  types: { bigint: postgres.BigInt },
});
```

Alternatively, catch the `does not exist` error class in the query wrapper and rebuild the cached statement on retry. Option 1 is simpler and has no perf impact on the pooled path (prepared statements don't survive the pool anyway).

Related: #167 (autopilot reconnect crash, which amplifies the impact of this issue).

Happy to open a PR.

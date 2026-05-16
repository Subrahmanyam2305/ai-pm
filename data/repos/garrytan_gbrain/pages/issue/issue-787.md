---
title: >-
  backfill-effective-date: raw BEGIN/COMMIT incompatible with Supabase pooler
  transaction mode
type: issue
slug: issue-787
createdAt: '2026-05-09T18:10:14Z'
number: 787
state: closed
labels: []
author: ethanbeard
assignees: []
comments: 2
created_at: '2026-05-09T18:10:14Z'
closed_at: '2026-05-10T03:51:17Z'
url: 'https://github.com/garrytan/gbrain/issues/787'
---
# backfill-effective-date: raw BEGIN/COMMIT incompatible with Supabase pooler transaction mode

**State**: closed | **Labels**: none
**Author**: ethanbeard | **Comments**: 2

## Symptom

After fixing #786 (the missing `engine.connect()` call) so v0.29.1 phase B can actually run, the next failure is:

```
Migration v0.29.1 reported status=partial
{"phases":[{"name":"schema","status":"complete"},{"name":"backfill_effective_date","status":"failed","detail":"UNSAFE_TRANSACTION: Only use sql.begin, sql.reserved or max: 1"}]}
```

## Root cause

`src/core/backfill-effective-date.ts` wraps each batch in raw `BEGIN`/`COMMIT` strings via `engine.executeRaw`:

```ts
if (isPostgres) {
  await engine.executeRaw(`BEGIN`);
  await engine.executeRaw(`SET LOCAL statement_timeout = '600s'`);
}

try {
  for (const r of rows) {
    // ... UPDATE pages ...
  }
  if (isPostgres) await engine.executeRaw(`COMMIT`);
} catch (e) {
  if (isPostgres) {
    try { await engine.executeRaw(`ROLLBACK`); } catch { /* ignore */ }
  }
  throw e;
}
```

postgres-js refuses raw `BEGIN` calls outside `sql.begin()` / `sql.reserved()` when configured with `prepare: false` + `max: 1` (the Supabase pgbouncer-safe shape). The runtime error is `UNSAFE_TRANSACTION: Only use sql.begin, sql.reserved or max: 1`.

This bites Supabase users specifically because the only working network path to many projects' Postgres is the pgbouncer transaction-mode pooler (port 6543). The direct port (5432) often resolves only over IPv6 and is unreachable without the IPv4 add-on. v0.30.1's ConnectionManager dual-pool work helps — when a code path goes through it — but `backfillEffectiveDate` calls `engine.executeRaw('BEGIN')` directly, bypassing the manager's transaction handling.

## Reproduction

1. Supabase project on a plan without IPv4 add-on (so direct 5432 is IPv6-only and unroutable from many networks).
2. Pull v0.30.2.
3. Apply #786 fix (or any other workaround so phase B actually executes).
4. Run `gbrain apply-migrations --yes`. Phase B fails with `UNSAFE_TRANSACTION`.

## Workarounds (none ideal)

1. **Remove the explicit BEGIN/COMMIT.** Auto-commit per UPDATE is acceptable for additive idempotent work like this backfill. Loses `SET LOCAL statement_timeout` (it requires a transaction scope), but for typical brain sizes (we ran on 477 pages) the per-row UPDATE is fast enough that the timeout isn't load-bearing. This is what we ran with locally.

2. **Route through ConnectionManager.** The proper fix per the v0.30.1 hardening direction. ConnectionManager.withTransaction() (or equivalent) knows to use `sql.begin()` correctly under pgbouncer transaction mode.

3. **Detect pooler mode and skip the transaction wrap.** Heuristic similar to the existing `prepare: false` detection in `db.ts` — port 6543 on Supabase = transaction-mode = no explicit BEGIN.

## Local patch

We removed the BEGIN/COMMIT entirely as the simplest unblock:

```diff
-      if (isPostgres) {
-        await engine.executeRaw(`BEGIN`);
-        await engine.executeRaw(`SET LOCAL statement_timeout = '600s'`);
-      }
+      // BEGIN/COMMIT removed — Supabase pooler transaction mode rejects
+      // explicit transactions via postgres-js. Auto-commit per UPDATE is
+      // acceptable for additive idempotent work.
       try {
         for (const r of rows) {
           // ... UPDATE pages ...
         }
-        if (isPostgres) await engine.executeRaw(`COMMIT`);
       } catch (e) {
-        if (isPostgres) {
-          try { await engine.executeRaw(`ROLLBACK`); } catch { /* ignore */ }
-        }
         throw e;
       }
```

This isn't the right upstream fix — workaround (2) is — but might be useful as a baseline diff.

## Environment

- gbrain v0.30.2 (master @ `c1e2a6d`)
- Bun v1.3.13
- Supabase Postgres via pgbouncer transaction-mode pooler (port 6543)
- Direct port: IPv6-only, no route from local network (no IPv4 add-on)
- macOS 25.3.0 (Darwin)

This may be a more general issue — anywhere gbrain core code uses raw `BEGIN`/`COMMIT` via `executeRaw` will break on the same configuration. Worth a `git grep -E "executeRaw\\(\\\`(BEGIN|COMMIT|ROLLBACK)" src/` audit.

Related: #786 (the missing connect() call that gates this code path running at all).

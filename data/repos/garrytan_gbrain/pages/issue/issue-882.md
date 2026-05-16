---
title: deriveDirectUrl() keeps pooler-style user when swapping to direct host
type: issue
slug: issue-882
createdAt: '2026-05-11T17:07:45Z'
number: 882
state: open
labels: []
author: ethanbeard
assignees: []
comments: 0
created_at: '2026-05-11T17:07:45Z'
url: 'https://github.com/garrytan/gbrain/issues/882'
---
# deriveDirectUrl() keeps pooler-style user when swapping to direct host

**State**: open | **Labels**: none
**Author**: ethanbeard | **Comments**: 0

## What

`deriveDirectUrl()` in `src/core/connection-manager.ts` correctly rewrites the
pooler URL host:port to the direct host:port for Supabase, but **preserves the
pooler-style username** (`postgres.<project-ref>`). Direct Supabase connections
require the bare `postgres` user — they reject the dotted form with
`password authentication failed for user "postgres.<ref>"`.

## Repro

Run `gbrain init --migrate-only` (or anything that goes through the schema
probe / DDL path) on a Supabase project where:
- `GBRAIN_DATABASE_URL=postgresql://postgres.<ref>:<pw>@aws-1-<region>.pooler.supabase.com:6543/postgres`
- `GBRAIN_DIRECT_DATABASE_URL` is unset (so the manager calls `deriveDirectUrl`)

Observed:

```
[gbrain] Prepared statements disabled (PgBouncer transaction-mode convention on port 6543).
password authentication failed for user "postgres.<ref>"
```

Reading the derived URL with a debugger confirms the username is
`postgres.<ref>` against host `db.<ref>.supabase.co:5432`.

## Expected

When `deriveDirectUrl` swaps the host from `*.pooler.supabase.com` →
`db.<ref>.supabase.co`, it should also rewrite the user from
`postgres.<ref>` → `postgres`. Supabase's docs explicitly call this out
([direct vs. pooler connection users](https://supabase.com/docs/guides/database/connecting-to-postgres#direct-vs-pooler-connections)):
direct uses `postgres`, transaction-pooler uses `postgres.<ref>`.

## Suggested fix

```ts
// inside deriveDirectUrl, after computing directHost
if (refMatch && refMatch[1] && isPoolerHost) {
  directHost = `db.${refMatch[1]}.supabase.co`;
  parsed.username = 'postgres';  // ← swap user when swapping host
}
```

i.e. the same `refMatch && isPoolerHost` branch that already determines we're
moving to the direct host should also normalize the username.

## Workaround

Set `GBRAIN_DIRECT_DATABASE_URL` explicitly to your direct URL
(`postgresql://postgres:<pw>@db.<ref>.supabase.co:5432/postgres`). The env
override (line 211: `opts.directUrl ?? envOverride ?? deriveDirectUrl(opts.url)`)
takes precedence over derive.

## Environment

- gbrain v0.32.0 (fresh upgrade from v0.30.2 today; bug present at least back
  to v0.31.x where dual-pool routing landed)
- Supabase Postgres on `pooler.supabase.com:6543`
- bun runtime
- macOS 25.3.0

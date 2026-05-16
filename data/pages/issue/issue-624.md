---
title: >-
  config.json database_url not honored by CLI without GBRAIN_DATABASE_URL
  env-var (regression in v0.26.x)
type: issue
slug: issue-624
createdAt: '2026-05-04T23:03:19Z'
number: 624
state: open
labels: []
author: onetechgroupll
assignees: []
comments: 0
created_at: '2026-05-04T23:03:19Z'
url: 'https://github.com/garrytan/gbrain/issues/624'
---
# config.json database_url not honored by CLI without GBRAIN_DATABASE_URL env-var (regression in v0.26.x)

**State**: open | **Labels**: none
**Author**: onetechgroupll | **Comments**: 0

## Summary

After upgrading from v0.22.4 → v0.26.7 (master tip), `gbrain` CLI commands ignore `~/.gbrain/config.json`'s `database_url` property and connect to a default/empty Postgres, surfacing as `relation "pages" does not exist` / `relation "sources" does not exist` errors.

Setting `GBRAIN_DATABASE_URL=postgresql://...` env-var resolves it.

## Reproduction

1. Have a working gbrain on Postgres (engine: `postgres`, populated DB at custom port, e.g. `:5433`).
2. `~/.gbrain/config.json` contains:
   ```json
   {
     "engine": "postgres",
     "database_url": "postgresql://<user>@localhost:5433/gbrain"
   }
   ```
3. Run `gbrain list -n 1` (or `sources list`, `put`, `doctor`, etc.) without `GBRAIN_DATABASE_URL`/`DATABASE_URL` set.
4. Result:
   ```
   relation "pages" does not exist
   ```
5. Run again with `GBRAIN_DATABASE_URL="postgresql://<user>@localhost:5433/gbrain" gbrain list -n 1` → works.

## Diagnosis

`getDbUrlSource()` in `src/core/config.ts` correctly reports `config-file`. `loadConfig()` returns the right URL. But the CLI's actual DB connection driver doesn't wire the config-file URL into the connection it opens. Setting the env-var is the only path that takes effect.

This appears to be a regression vs v0.22.4, where a config-only setup worked.

## Workaround

Persistent fix in `~/.zshrc`:

```bash
export GBRAIN_DATABASE_URL="postgresql://<user>@localhost:5433/gbrain"
```

`~/.gbrain/autopilot-run.sh` already sources `~/.zshrc`, so the autopilot picks it up.

## Environment

- macOS 26.3
- gbrain 0.26.7 (from master, `git pull && bun install && bun link`)
- Postgres 18.3 (Homebrew)
- bun 1.3.13
- Schema v34


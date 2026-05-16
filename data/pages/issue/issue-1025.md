---
title: >-
  gbrain config set persists to postgres config table but ~/.gbrain/config.json
  and config show both stay silent — operators conclude CLI is silently failing
type: issue
slug: issue-1025
createdAt: '2026-05-15T13:43:53Z'
number: 1025
state: open
labels: []
author: billy-armstrong
assignees: []
comments: 0
created_at: '2026-05-15T13:43:53Z'
url: 'https://github.com/garrytan/gbrain/issues/1025'
---
# gbrain config set persists to postgres config table but ~/.gbrain/config.json and config show both stay silent — operators conclude CLI is silently failing

**State**: open | **Labels**: none
**Author**: billy-armstrong | **Comments**: 0

### Problem

For postgres-backed brains, `gbrain config set <key> <value>` writes to the postgres `config` table. The CLI prints `Set <key> = <value>` successfully. The value is readable via `gbrain config get <key>`. However:

1. `~/.gbrain/config.json` is **unchanged** (it only ever holds `engine` + `database_url`).
2. `gbrain config show` only displays file-based keys, not DB-backed keys.

An operator who runs `set`, then checks `show` or `cat ~/.gbrain/config.json` to confirm, sees no record of their write and reasonably concludes the CLI silently failed. Bit two of us over the past session — wasted real troubleshooting time.

### Repro

```bash
$ cat ~/.gbrain/config.json
{"engine":"postgres","database_url":"postgresql://..."}

$ gbrain config set embedding_model ollama:test
Set embedding_model = ollama:test

$ cat ~/.gbrain/config.json    # unchanged
{"engine":"postgres","database_url":"postgresql://..."}

$ gbrain config show
GBrain config:
  engine: postgres
  database_url: postgresql://gbrain:***@localhost:5432/gbrain
# ^ no embedding_model row, even though it's set

$ gbrain config get embedding_model
ollama:test    # value IS persisted, just in postgres `config` table

$ psql gbrain -c "SELECT key, value FROM config WHERE key='embedding_model';"
 embedding_model | ollama:test
```

### Asks (any one)

1. **Make destination explicit in `set` output**: e.g. `Set embedding_model = ollama:test (postgres.config table)` or `(~/.gbrain/config.json)` depending on which store was written. Even one extra word resolves the confusion.
2. **`gbrain config show` should unify both stores**: dump file-config keys AND DB-config keys with a small annotation showing source. The current behavior hides half the truth.
3. **Document the dual-store pattern** in README or a `docs/config.md` so operators know there are two stores.

Possibly related: #671 (closed) about `config show` hiding `embedding_model` / `embedding_dimensions`. The reporter's symptom matches half of this issue.

### Why this matters

Operators trust `show` as the source of truth. When `show` misses keys that `get` returns, the user model of "the CLI manages config" breaks down. This becomes especially painful in operational handoffs — one operator sets via `set`, the next operator's `show` reports the config is empty, and they redo work.


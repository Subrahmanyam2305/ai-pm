---
title: >-
  bug: `gbrain config show` hides embedding_model / embedding_dimensions /
  expansion_model / chat_model keys
type: issue
slug: issue-671
createdAt: '2026-05-06T10:02:23Z'
number: 671
state: closed
labels: []
author: mochafreddo
assignees: []
comments: 0
created_at: '2026-05-06T10:02:23Z'
closed_at: '2026-05-07T03:58:23Z'
url: 'https://github.com/garrytan/gbrain/issues/671'
---
# bug: `gbrain config show` hides embedding_model / embedding_dimensions / expansion_model / chat_model keys

**State**: closed | **Labels**: none
**Author**: mochafreddo | **Comments**: 0

## Summary

`gbrain config show` displays only `engine` and `database_url`, hiding `embedding_model`, `embedding_dimensions`, `expansion_model`, `chat_model`, and any other `GBrainConfig` keys. The values **are** persisted (`gbrain config get embedding_model` returns them, schema/gateway/probe wiring all read them) — only the display is filtered.

## Repro on v0.27.0

```bash
$ gbrain config set embedding_model ollama:nomic-embed-text
Set embedding_model = ollama:nomic-embed-text
$ gbrain config set embedding_dimensions 768
Set embedding_dimensions = 768

$ gbrain config show
GBrain config:
  engine: postgres
  database_url: postgresql://gbrain:***@127.0.0.1:63131/brain
# (no mention of embedding_model / embedding_dimensions, which are present in config.json on disk)

$ gbrain config get embedding_model
ollama:nomic-embed-text
$ gbrain config get embedding_dimensions
768

$ cat ~/.gbrain/config.json
{
  "engine": "postgres",
  "database_url": "postgresql://...",
  "embedding_model": "ollama:nomic-embed-text",
  "embedding_dimensions": 768
}
```

`config show` is the obvious "is my brain configured the way I expect?" surface for users debugging embedding setup. Hiding these keys cost me ~30 minutes when chasing a dim-mismatch issue (#OTHER) — I could see `provider list` show ollama as `ready` and `provider test` succeed, but couldn't easily confirm what `config.json` actually had without inspecting the raw file.

## Suggested fix

`config show` should iterate the full `GBrainConfig` shape and either:

1. Print every populated key (with secrets masked the same way `database_url` already is); or
2. Add a `--json` / `--all` flag that includes them.

Masking is already in place for `database_url`; same approach for `openai_api_key` if it sneaks in.

## Environment

- gbrain 0.27.0 (dev checkout at `~/gbrain/`)
- Postgres engine via `pgvector/pgvector:pg17`
- macOS 25.4.0 / Apple M4 Pro / Bun 1.3.13


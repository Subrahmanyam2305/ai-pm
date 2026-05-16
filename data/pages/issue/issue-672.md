---
title: >-
  bug: dim-mismatch error message recommends `gbrain migrate --embedding-model …
  --embedding-dimensions …` but `migrate` only supports engine migration
type: issue
slug: issue-672
createdAt: '2026-05-06T10:02:26Z'
number: 672
state: closed
labels: []
author: mochafreddo
assignees: []
comments: 0
created_at: '2026-05-06T10:02:26Z'
closed_at: '2026-05-07T03:58:23Z'
url: 'https://github.com/garrytan/gbrain/issues/672'
---
# bug: dim-mismatch error message recommends `gbrain migrate --embedding-model … --embedding-dimensions …` but `migrate` only supports engine migration

**State**: closed | **Labels**: none
**Author**: mochafreddo | **Comments**: 0

## Summary

When `gbrain` detects an embedding-dimension mismatch between the configured model and the schema, it suggests:

```
Fix: Run `gbrain migrate --embedding-model ollama:nomic-embed-text --embedding-dimensions 768` or change models.
```

But `gbrain migrate` is **engine migration only** (`--to <supabase|pglite> [--url] [--path]`) and does not accept `--embedding-model` / `--embedding-dimensions`. The suggested command exits with a usage error.

## Repro on v0.27.0

```bash
$ gbrain providers test --touchpoint embedding
Probing embedding provider...
  ✗ config error (257ms): Embedding dim mismatch: model nomic-embed-text returned 768 but schema expects 1536.
    Fix: Run `gbrain migrate --embedding-model ollama:nomic-embed-text --embedding-dimensions 768` or change models.

$ gbrain migrate --embedding-model ollama:nomic-embed-text --embedding-dimensions 768
Usage: gbrain migrate --to <supabase|pglite> [--url <url>] [--path <path>] [--force]
# (--embedding-* flags silently dropped; only engine migration is supported)
```

The error-message string lives in `src/core/ai/gateway.ts:229`:

```ts
`Run \`gbrain migrate --embedding-model ${getEmbeddingModel()} --embedding-dimensions ${first.length}\` or change models.`
```

while `migrate-engine.ts` doesn't grow embedding-related flags. So the message points at a path that doesn't exist anywhere in the CLI.

## Why this matters

Users hitting a dim mismatch (very common when switching from default OpenAI 1536 to local ollama 768) follow the suggested fix verbatim, get a usage error, and end up either:

- assuming gbrain has no migration path and dropping `pgdata` to start fresh (data loss); or
- finding `gbrain init --migrate-only` themselves, which doesn't actually `ALTER COLUMN` an existing `vector(N)` either (because schema uses `IF NOT EXISTS`).

In practice, the only working fix is manual `ALTER TABLE content_chunks ALTER COLUMN embedding TYPE vector(N)` via raw SQL.

## Suggested fix

Either:

1. Implement `gbrain migrate --embedding-model X --embedding-dimensions N` to do the `DROP INDEX vector_idx; UPDATE … SET embedding = NULL; ALTER COLUMN … TYPE vector(N); init schema (recreates index)` dance; or
2. Change the error message to point at the actual workflow (`gbrain init --supabase --url ... --embedding-model X --embedding-dimensions N --non-interactive` for fresh brains, plus a docs page for existing brains).

(1) is the substantially better UX — switching embedding models is a common enough operation to deserve a first-class command.

## Environment

- gbrain 0.27.0
- Postgres engine
- macOS 25.4.0 / Apple M4 Pro / Bun 1.3.13


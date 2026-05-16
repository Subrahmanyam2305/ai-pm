---
title: >-
  bug: `gbrain init … --embedding-dimensions 768` on fresh Postgres still
  creates `content_chunks.embedding vector(1536)` (silent dim corruption)
type: issue
slug: issue-673
createdAt: '2026-05-06T10:02:28Z'
number: 673
state: closed
labels: []
author: mochafreddo
assignees: []
comments: 0
created_at: '2026-05-06T10:02:28Z'
closed_at: '2026-05-07T03:58:21Z'
url: 'https://github.com/garrytan/gbrain/issues/673'
---
# bug: `gbrain init … --embedding-dimensions 768` on fresh Postgres still creates `content_chunks.embedding vector(1536)` (silent dim corruption)

**State**: closed | **Labels**: none
**Author**: mochafreddo | **Comments**: 0

## Summary

A fresh `gbrain init --supabase --url ... --embedding-model ollama:nomic-embed-text --embedding-dimensions 768 --non-interactive` against an empty Postgres database creates `content_chunks.embedding` as `vector(1536)` instead of `vector(768)`. The gateway is correctly configured at the time `initSchema()` runs (the init log even prints `Embedding: ollama:nomic-embed-text (768d)`), but the resulting column type is the default 1536.

This causes silent corruption: `gbrain providers test` succeeds, `gbrain put_page` succeeds, but the first `gbrain sync` blows up with `expected 1536 dimensions, not 768` for every file.

## Repro on v0.27.0

```bash
# Start with an empty Postgres database (pgvector/pgvector:pg17 docker container with fresh volume)
$ docker compose down -v && docker compose up -d   # wipes ~/.gbrain/pgdata
$ rm -f ~/.gbrain/config.json

$ source ~/.gbrain/.env
$ DB_URL="postgresql://gbrain:${POSTGRES_PASSWORD}@127.0.0.1:63131/brain"

$ gbrain init --supabase --url "$DB_URL" \
    --embedding-model ollama:nomic-embed-text \
    --embedding-dimensions 768 \
    --non-interactive

# Output includes (from initPostgres in src/commands/init.ts:257):
#   Embedding: ollama:nomic-embed-text (768d)
#   Connecting to database...
#   Running schema migration...
#   ...
#   Brain ready. 0 pages. Engine: Postgres ...
```

After init:

```bash
$ cat ~/.gbrain/config.json
{
  "engine": "postgres",
  "database_url": "postgresql://...",
  "embedding_model": "ollama:nomic-embed-text",
  "embedding_dimensions": 768
}

# Gateway / probe say 768d
$ gbrain providers test --touchpoint embedding
  ✓ 678ms, 768 dims
All probes green.

# But the actual schema column is 1536d
$ bun -e '
  import { createEngine } from "/Users/.../gbrain/src/core/engine-factory.ts";
  import { loadConfig, toEngineConfig } from "/Users/.../gbrain/src/core/config.ts";
  const cfg = loadConfig();
  const engine = await createEngine(toEngineConfig(cfg));
  await engine.connect(toEngineConfig(cfg));
  const sql = (engine as any).sql;
  const r = await sql`SELECT format_type(atttypid, atttypmod) AS t FROM pg_attribute WHERE attrelid = '"'"'content_chunks'"'"'::regclass AND attname = '"'"'embedding'"'"'`;
  console.log(r);
  await engine.disconnect();
'
[ { t: "vector(1536)" } ]   # ← EXPECTED: vector(768)

$ gbrain sync --repo /path/to/repo --strategy code --source X
  Warning: skipped admin-frontend/README.md: expected 1536 dimensions, not 768
  Warning: skipped admin-frontend/CLAUDE.md: expected 1536 dimensions, not 768
  ... (94 such failures)
  Import complete: 0 pages imported, 95 skipped (94 errors)
  Sync BLOCKED at <commit>: 94 file(s) failed to parse.
```

## Workaround

Manual `ALTER TABLE` via Bun script using gbrain's own engine factory:

```ts
import { createEngine } from '.../core/engine-factory.ts';
import { loadConfig, toEngineConfig } from '.../core/config.ts';
const cfg = loadConfig();
const engine = await createEngine(toEngineConfig(cfg));
await engine.connect(toEngineConfig(cfg));
const sql = (engine as any).sql;
await sql`DROP INDEX IF EXISTS idx_chunks_embedding`;
await sql`UPDATE content_chunks SET embedding = NULL`;
await sql`ALTER TABLE content_chunks ALTER COLUMN embedding TYPE vector(768) USING NULL`;
// then `gbrain init --migrate-only` to recreate the HNSW index
```

After the manual ALTER + `gbrain init --migrate-only`, `gbrain sync` succeeds (94 pages, 662 chunks, all 663 embedded with ollama in 21.3s on M4 Pro).

## Diagnosis pointers (best-effort, leave to maintainers)

- `src/commands/init.ts:248-260` correctly calls `configureGateway({ embedding_model, embedding_dimensions, … })` *before* `engine.initSchema()` (line 308) and prints the `Embedding: …` log.
- `src/core/postgres-engine.ts:105-114` reads `gw.getEmbeddingDimensions()` inside `initSchema()` and substitutes `vector(1536)` → `vector(${dims})` in `SCHEMA_SQL`.
- The `try { … } catch { /* gateway not yet configured */ }` block silently falls back to `dims = 1536` if `requireConfig()` throws.
- One hypothesis: dynamic `await import('./ai/gateway.ts')` from inside `postgres-engine.ts` resolves to a different module instance than `await import('../core/ai/gateway.ts')` from `init.ts` — so the `configureGateway` call from init.ts populates module instance A, while `getEmbeddingDimensions()` from initSchema reads module instance B (which throws → catch → defaults).
- Another hypothesis: one of the 32 migrations applied via `runMigrations()` *creates* `content_chunks` with hardcoded `vector(1536)`, post-dating the `SCHEMA_SQL` substitution that ran with the right dim. (search for `CREATE TABLE … content_chunks` / `ALTER … embedding` across `src/core/migrate.ts`.)

Either fix would unblock first-time setup with a non-default embedding model — currently the documented "set up local embeddings" path is unusable end-to-end.

## Severity

High — silent corruption with deferred failure mode. The user is told their setup is fine (`providers test` green, init exits 0) and only discovers the dim mismatch when their first sync rejects every file.

## Environment

- gbrain 0.27.0 (dev checkout at `~/gbrain/`, Bun 1.3.13)
- Postgres engine, `pgvector/pgvector:pg17` (pgvector 0.8.2)
- macOS 25.4.0 / Apple M4 Pro / 24 GB
- ollama 0.7.x serving `nomic-embed-text:latest` (137M params, F16, 768 native dim)


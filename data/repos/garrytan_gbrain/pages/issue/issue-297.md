---
title: >-
  proposal: configurable embedding provider (Ollama / OpenAI-compatible
  endpoints)
type: issue
slug: issue-297
createdAt: '2026-04-21T07:26:13Z'
number: 297
state: closed
labels: []
author: kengwei
assignees: []
comments: 1
created_at: '2026-04-21T07:26:13Z'
closed_at: '2026-05-10T03:35:55Z'
url: 'https://github.com/garrytan/gbrain/issues/297'
---
# proposal: configurable embedding provider (Ollama / OpenAI-compatible endpoints)

**State**: closed | **Labels**: none
**Author**: kengwei | **Comments**: 1

## Problem

`src/core/embedding.ts` hardcodes OpenAI's API endpoint and `text-embedding-3-large` at 1536 dimensions. Any deployment wanting local or self-hosted embeddings (Ollama, LocalAI, LM Studio, vLLM, TEI) has to fork.

Concrete blockers I hit wiring up a shared-Postgres deployment across Mac + two agent hosts:

1. **Privacy** — page content for a personal brain includes notes, transcripts, and financial docs. Sending every insert to OpenAI isn't acceptable.
2. **Cost avoidance at personal-brain scale** — not the dollar amount, the dependency. Ollama + `mxbai-embed-large` runs on hardware I already own.
3. **Existing patch** — I carry a local patch to get this working; it's the kind of fork-maintenance tax that's worth upstreaming if the maintainers agree on shape.

## Proposed shape

Provider-agnostic, defaults unchanged (OpenAI at 1536-d). Configuration via the existing `config` table + env-var overrides, same pattern as `GBRAIN_POOL_SIZE`:

- `embedding.provider` — `'openai' | 'ollama'` (default: `'openai'`)
- `embedding.model` — existing; semantics unchanged
- `embedding.base_url` — Ollama endpoint (default: `http://127.0.0.1:11434`)
- `embedding.dimensions` — existing; semantics unchanged

Env overrides: `GBRAIN_EMBEDDING_PROVIDER`, `GBRAIN_EMBEDDING_MODEL`, `GBRAIN_EMBEDDING_DIMENSIONS`, `GBRAIN_OLLAMA_BASE_URL` (fallback: `OLLAMA_HOST`).

No new operation, no MCP surface change, no schema change in this PR.

## What I have

A working patch against v0.14.2 (forward-ported from v0.9.2). Structure:

- `src/core/embedding.ts` — introduces `EmbeddingProvider` type, `resolveEmbeddingConfig()`, dispatches to `embedWithOpenAI` / `embedWithOllama`. Retry + backoff preserved.
- `src/commands/config.ts` — `gbrain config list` surfaces the new keys.
- `src/core/search/hybrid.ts` — removes `OPENAI_API_KEY` early-return shortcut; falls back via existing try/catch.
- `src/commands/embed.ts`, `src/core/import-file.ts` — pass engine through so `resolveEmbeddingConfig` can read the config table.

~200 LOC added, ~70 removed. Default behavior unchanged for existing users.

## Out of scope for this PR

- **Schema dimension parameterization.** `schema-embedded.ts:41` hardcodes `vector(1536)`. Non-1536 models require a post-init `ALTER COLUMN` today. Worth fixing, but belongs in a separate PR — this one stays focused on the provider abstraction.
- **Other OpenAI-compatible providers** (LocalAI, TEI). The `embedding.base_url` knob makes them work, but I'm only testing Ollama. Happy to document the OpenAI-compat caveat; others can contribute test coverage for their stack.

## Open questions for the maintainer

1. **Direction:** does a provider abstraction belong in upstream, or would you prefer to keep embedding OpenAI-only and route alternatives through the engine layer / a sidecar?
2. **Config surface:** dot-notation (`embedding.provider`) or underscore (`embedding_provider`)? I can match whichever you prefer — codebase shows both patterns (`GBRAIN_POOL_SIZE` env vs `embedding_model` config row).
3. **Test story:** happy to add a unit test for `resolveEmbeddingConfig` (pure function, no network). Live-Ollama E2E seems too heavy for CI — would a mocked-fetch integration test be acceptable, or should E2E stay OpenAI-only?

If the direction is a yes, I'll open the PR with the points above addressed. If there's a preferred shape I haven't considered, happy to adapt before committing cycles to cleanup.


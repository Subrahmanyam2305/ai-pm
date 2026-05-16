---
title: Support hosted Perplexity embeddings without breaking embed jobs
type: issue
slug: issue-1046
createdAt: '2026-05-15T21:22:14Z'
number: 1046
state: open
labels: []
author: peacockesq
assignees: []
comments: 0
created_at: '2026-05-15T21:22:14Z'
url: 'https://github.com/garrytan/gbrain/issues/1046'
---
# Support hosted Perplexity embeddings without breaking embed jobs

**State**: open | **Labels**: none
**Author**: peacockesq | **Comments**: 0

## Problem
The embed job can be configured for Perplexity hosted embeddings (`pplx-embed-v1-4b`, 2560 dimensions), but the current OpenAI-compatible assumptions are wrong for that path:

- hosted Perplexity should use migrated `PERPLEXITY_API_KEY` / `PPLX_API_KEY`, not silently fall back to `OPENAI_API_KEY`
- hosted Perplexity returns `base64_int8`, not float arrays
- 2560-dimensional vectors exceed pgvector HNSW `vector` limits and need `halfvec` storage/opclass for ANN search

That makes the old `embed --stale` / maintenance-cycle embed job fragile or failed after migrating away from OpenAI embeddings.

## Expected
- OpenAI-compatible providers keep the existing float-vector behavior.
- Hosted Perplexity embeddings are requested and decoded correctly.
- Postgres embedding storage/search/upsert uses `halfvec(2560)` when dimensions exceed 2000.
- Existing embed tests cover the regression.

## Proof target
- `bun run typecheck`
- targeted embedding tests
- full `bun test` if the suite completes in CI

Related: #771


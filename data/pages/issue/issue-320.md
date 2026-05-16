---
title: 'Feature: Support local embedding providers (e.g. qmd, Ollama, LM Studio)'
type: issue
slug: issue-320
createdAt: '2026-04-22T05:59:37Z'
number: 320
state: closed
labels: []
author: Hansen1018
assignees: []
comments: 2
created_at: '2026-04-22T05:59:37Z'
closed_at: '2026-05-10T03:35:53Z'
url: 'https://github.com/garrytan/gbrain/issues/320'
---
# Feature: Support local embedding providers (e.g. qmd, Ollama, LM Studio)

**State**: closed | **Labels**: none
**Author**: Hansen1018 | **Comments**: 2

## Problem

Currently gbrain's embedding service only supports OpenAI API via the `openai` npm package. This forces agents to depend on external paid APIs when they may already have local embedding infrastructure (qmd, Ollama, LM Studio, etc.) running.

## Use Case

User has qmd running locally with `ggml-org/embeddinggemma-300M-GGUF` — a fully local, no-API-key embedding pipeline. gbrain's import/embed pipeline cannot use this.

## Proposed Solution

Support configurable embedding providers in `src/core/embedding.ts`:

```bash
# Environment variables:
EMBEDDING_PROVIDER=openai|qmd|ollama|lmstudio  # default: openai
QMD_EMBED_URL=http://localhost:8080/embed
OLLAMA_EMBED_URL=http://localhost:11434/api/embeddings
LMSTUDIO_EMBED_URL=http://localhost:1234/v1/embeddings
```

Or via config file:
```json
{
  "embedding": {
    "provider": "qmd",
    "url": "http://localhost:8080/embed",
    "model": "ggml-org/embeddinggemma-300M-GGUF"
  }
}
```

## Alternative: MCP Integration

qmd exposes an MCP server (`qmd mcp --stdio`). gbrain could call `qmd query` with structured output for embedding tasks, which would reuse qmd's existing index and embedding pipeline.

## Implementation Hint

`src/core/embedding.ts` exposes `embed()` and `embedBatch()`. Adding a provider abstraction layer with a switch on `process.env.EMBEDDING_PROVIDER` would be the minimal change — keep OpenAI as default for backward compatibility.

## Priority

Medium — keyword search still works, but vector search is critical for production brain quality at scale.

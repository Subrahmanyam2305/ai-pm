---
title: Ollama v0.21+ /v1/embeddings returns empty embeddings on batch input
type: issue
slug: issue-328
createdAt: '2026-04-22T09:42:37Z'
number: 328
state: open
labels: []
author: maxkandel99-arch
assignees: []
comments: 0
created_at: '2026-04-22T09:42:37Z'
url: 'https://github.com/garrytan/gbrain/issues/328'
---
# Ollama v0.21+ /v1/embeddings returns empty embeddings on batch input

**State**: open | **Labels**: none
**Author**: maxkandel99-arch | **Comments**: 0

## Bug Description

Ollama v0.21.0+ `/v1/embeddings` (OpenAI-compatible endpoint) returns **empty embeddings** when the `input` field is an array (batch request).

## Environment

- Ollama v0.21.0 (Windows)
- nomic-embed-text model
- GBrain v0.9.2

## Steps to Reproduce

```
curl -X POST http://localhost:11434/v1/embeddings \
  -H "Content-Type: application/json" \
  -d "{\"model\":\"nomic-embed-text\",\"input\":[\"hello world\"]}"

Returns: {"data":[{"embedding": [], "index": 0}]}  ← EMPTY
```

## Workaround

Using Ollama **native API** (`/api/embeddings`) with `prompt` field works correctly:

```
curl -X POST http://localhost:11434/api/embeddings \
  -H "Content-Type: application/json" \
  -d "{\"model\":\"nomic-embed-text\",\"prompt\":\"hello world\"}"

Returns: {"embedding":[...]}  ← OK (768 dims)
```

## PR

PR #327 adds a `GBRAIN_EMBEDDING_PROVIDER=local` mode that uses the native API to work around this on Windows + Ollama v0.21.


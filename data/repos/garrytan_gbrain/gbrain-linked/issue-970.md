---
title: Add max_batch_tokens for gemini-embedding-001 recipe
type: issue
tags:
  - issue
---
# Add max_batch_tokens for gemini-embedding-001 recipe

**State**: open | **Labels**: none
**Author**: shandutta | **Comments**: 0

## Summary

The Google Gemini embedding recipe declares `gemini-embedding-001` but does not set `max_batch_tokens`, so startup/runtime warnings can complain that the embedding batch cap is missing.

## Evidence

Google's Gemini Embedding model page documents the `gemini-embedding-001` input token limit as 2,048 tokens:

https://ai.google.dev/gemini-api/docs/models/gemini-embedding-001

## Expected

The recipe should encode the documented cap so the gateway can pre-split batches and avoid the missing-`max_batch_tokens` warning.

## Local patch tested

I added:

```ts
max_batch_tokens: 2048,
```

to `src/core/ai/recipes/google.ts` under the embedding touchpoint.

Verification:

```bash
bun test test/recipes-contract.test.ts
# pass
```


---
title: Voyage 2048d provider option is not sent as output_dimension on the wire
type: issue
slug: issue-865
createdAt: '2026-05-11T10:59:44Z'
number: 865
state: open
labels: []
author: 100yenadmin
assignees: []
comments: 1
created_at: '2026-05-11T10:59:44Z'
url: 'https://github.com/garrytan/gbrain/issues/865'
---
# Voyage 2048d provider option is not sent as output_dimension on the wire

**State**: open | **Labels**: none
**Author**: 100yenadmin | **Comments**: 1

## TL;DR

Voyage's OpenAI-compatible embedding endpoint only returns the configured vector width when the HTTP request body includes `output_dimension`, but the current GBrain provider-options path gives the AI SDK `output_dimension` directly, which the SDK drops before the request is sent. The result is a quiet schema mismatch for brains initialized at 2048 dimensions: GBrain expects `vector(2048)`, Voyage defaults the response to its provider default, and the first embed fails or stores unusable vectors.

```mermaid
flowchart LR
  A["GBrain config\nembedding_dimensions=2048"] --> B["dimsProviderOptions()"]
  B --> C["AI SDK openai-compatible adapter"]
  C --> D["Voyage HTTP request"]
  D --> E["Voyage response vectors"]

  B -. current .-> X["{ output_dimension: 2048 }"]
  X -. dropped by SDK .-> D

  B --> Y["{ dimensions: 2048 }"]
  Y --> C
  C --> Z["gateway shim rewrites\ndimensions -> output_dimension"]
  Z --> D
```

## Why This Matters

This breaks the exact setup GBrain advertises for modern Voyage recipes: a user can initialize a 2048-dimensional brain successfully, pass schema checks, and still fail at the first real embedding request because the provider never received the dimension instruction.

The bug is especially confusing because upstream already has a Voyage compatibility fetch wrapper that rewrites `dimensions` to `output_dimension`. The missing piece is earlier in the pipeline: the request has to use the SDK-supported key first, otherwise the wrapper never sees anything to rewrite.

## Repro

1. Configure a Voyage 2048-dimensional brain:

```bash
gbrain init --pglite --embedding-model voyage:voyage-4-large --embedding-dimensions 2048
export VOYAGE_API_KEY=...
gbrain providers test --model voyage:voyage-4-large
```

2. Observe the provider request body. Without the fix, `output_dimension` is absent.
3. Voyage returns the provider default vector width instead of 2048.
4. GBrain rejects the vector because the DB schema expects `vector(2048)`.

## Root Cause

`src/core/ai/dims.ts` currently returns this for Voyage models on the OpenAI-compatible adapter:

```ts
{ openaiCompatible: { output_dimension: dims } }
```

The AI SDK OpenAI-compatible adapter forwards `dimensions`; it does not forward arbitrary Voyage-specific `output_dimension` provider options. GBrain's `voyageCompatFetch` already knows how to translate `dimensions` to Voyage's actual wire key, so the resolver should feed the SDK the key it accepts:

```ts
{ openaiCompatible: { dimensions: dims } }
```

## Acceptance Criteria

- `dimsProviderOptions('openai-compatible', 'voyage-4-large', 2048)` returns SDK-compatible `dimensions`.
- The actual HTTP request body sent to Voyage contains `output_dimension: 2048`.
- `encoding_format` remains set so the existing Voyage response shim continues to parse base64 embeddings.
- `voyage-4-nano` participates in the same dimension-output behavior.
- Non-flexible Voyage models still do not receive dimension provider options.

## Agent Implementation Notes

Patch should stay small and provider-specific:

- update `src/core/ai/dims.ts`
- add/adjust tests in `test/ai/gateway.test.ts`
- do not change schema initialization, HNSW policy, provider recipes, or generic OpenAI-compatible behavior in this PR

The important test is a wire-level fetch stub that calls `embed(['dimension probe'])` and asserts the final parsed request body includes `output_dimension: 2048`. A unit assertion on `dimsProviderOptions()` alone is not enough because the failure happens across the SDK boundary.


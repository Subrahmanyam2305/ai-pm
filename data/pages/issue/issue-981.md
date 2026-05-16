---
title: Pluggable embedding provider (Gemini support)
type: issue
slug: issue-981
createdAt: '2026-05-14T04:32:35Z'
number: 981
state: closed
labels: []
author: mel0107
assignees: []
comments: 1
created_at: '2026-05-14T04:32:35Z'
closed_at: '2026-05-14T16:36:25Z'
url: 'https://github.com/garrytan/gbrain/issues/981'
---
# Pluggable embedding provider (Gemini support)

**State**: closed | **Labels**: none
**Author**: mel0107 | **Comments**: 1

## Context

I'm running gbrain against Supabase across a few agents (Claude Code, OpenClaw, Hermes) and recently wired up a GitHub Actions workflow that ingests a repo of project artifacts into the shared brain on every push. The one thing missing for end-to-end vector search in CI is an embedding provider key.

We're already on Google AI Tier 2 for other agent work. Provisioning a separate OpenAI API key just for `text-embedding-3-large` would mean a second billing rail for one feature, when the same `1536`-dim vector space is available from `gemini-embedding-001` via `outputDimensionality=1536`.

Before opening a PR, I wanted to check fit with the project's direction.

## Proposal

Add a thin provider abstraction inside `src/core/embedding.ts` so `embed` / `embedBatch` route to either OpenAI or Gemini, with provider resolved once at first use from the environment.

**Selection precedence (proposed):**
1. `GBRAIN_EMBEDDING_PROVIDER=openai|gemini` (explicit override)
2. `OPENAI_API_KEY` set, route to openai (current default)
3. `GEMINI_API_KEY` set, route to gemini
4. Neither, `embed()` throws a clear error at call time, not at import (matches today's OpenAI only behavior of failing at API call, so importing the module never throws for users who never embed)

**Backward compatibility:** when both keys are set without an explicit override, OpenAI wins. Existing brains keep working with no env changes.

**Schema:** unchanged. Both providers emit `Float32Array(1536)`. The `vector(1536)` pgvector column and HNSW index are untouched. No migration.

**Cross provider hygiene:** documented limitation. Brains that switch providers mid life have mixed space embeddings until `gbrain embed --all` re-embeds under the new provider.

**Cost estimation:** still uses OpenAI tiktoken via `chunkers/code.ts`. For Gemini the per token cost preview is approximate (under 10% gap for English content). Could be tightened later with a Gemini specific `models.countTokens` call.

## Footprint

I have a working implementation locally that I'd open as a PR if the direction is welcome:

- `src/core/embedding.ts`: provider abstraction, both providers, lazy selection, backward compatible `EMBEDDING_MODEL` / `EMBEDDING_DIMENSIONS` / `EMBEDDING_COST_PER_1K_TOKENS` exports.
- `test/embedding-provider.test.ts`: 8 unit tests covering selection precedence and the Gemini request shape (mocked, no live API).
- `test/sync-cost-preview.test.ts`: relax the OpenAI exact price pin to a supported provider band, since the cost constant now reflects whichever provider resolved.
- `docs/ENGINES.md`: new "Embedding providers" section.
- `README.md`: one line pipeline diagram update.

Net change: ~400 LOC added (most of it the new provider class plus tests), ~50 LOC modified.

Public API (`embed`, `embedBatch`) is unchanged. No call sites elsewhere in the codebase need updates.

## Questions for you

1. Is a Gemini provider in scope, or do you prefer to keep `embedding.ts` OpenAI only and let users solve this externally (e.g. wrapper at the CLI level)?
2. If yes: any preferences on selection precedence, env var names, or scope (e.g. would you want this gated behind a config flag in `~/.gbrain/config.json` rather than env driven)?
3. Naming: I went with `GBRAIN_EMBEDDING_PROVIDER` as the explicit override. Happy to change to whatever convention fits the project.

Happy to open the PR as is, iterate on the design before coding, or close this out if it's not the direction you want.

Thanks for gbrain. It's been quietly useful.


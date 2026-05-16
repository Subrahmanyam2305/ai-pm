---
title: 'Context for PRs #580–#583: i18n + local model support (a thank-you note)'
type: issue
slug: issue-584
createdAt: '2026-05-03T11:08:13Z'
number: 584
state: open
labels: []
author: rafaelreis-r
assignees: []
comments: 1
created_at: '2026-05-03T11:08:13Z'
url: 'https://github.com/garrytan/gbrain/issues/584'
---
# Context for PRs #580–#583: i18n + local model support (a thank-you note)

**State**: open | **Labels**: none
**Author**: rafaelreis-r | **Comments**: 1

## Hi 👋

First off — thank you for `gbrain`. I've been running it as the persistence layer for a personal ops assistant for the last few months and it's been delightful: the engine swap (PGLite ↔ Postgres), the chunker discipline, the Cathedral migrations, the strict-but-friendly `doctor` output. It's rare software.

This issue isn't a bug report, more a context note for four PRs I just opened. They emerged from running gbrain in a Portuguese-language brain on top of a self-hosted Postgres, and wanting to point the embedder at a local Ollama. Each PR stands alone but they share a common shape:

> *Most users will never touch this knob. The default behavior must not change. But for the small set of users who need to change it, source-patching is the only option today.*

So each PR turns one hardcoded value into an env var with a validated default that matches the historical behavior exactly.

## The four PRs

### #580 — `feat(search): make FTS language configurable via GBRAIN_FTS_LANGUAGE`

The smallest one, conceptually. `to_tsvector('english', ...)` is hardcoded in `postgres-engine.ts` and `pglite-engine.ts`. For an English brain it's correct; for any other language it tokenizes incorrectly, so search misses obvious matches (Portuguese stemming, German compound splitting, etc.).

This PR:

- Adds `src/core/fts-language.ts` with `getFtsLanguage()` (reads `GBRAIN_FTS_LANGUAGE`, defaults to `'english'`)
- Validates against `/^[a-z][a-z0-9_]*$/` — the regex matches Postgres's own naming rules and prevents SQL injection since the value is interpolated, not parameterized (FTS config names can't be `$1`'d)
- Refactors both engine search methods to use it
- 14 unit tests, including injection attempts

Standalone — no dependencies on the other PRs.

### #581 — `feat(search): apply configured FTS language in trigger functions (v33)`

Once search reads the configured language, the *trigger functions that populate the FTS columns* still write `to_tsvector('english', ...)`. So queries find no matches because the index was built with a different analyzer than the query.

This PR:

- Adds migration v33 that recreates both trigger functions (`pages_fts_trigger`, `content_chunks_fts_trigger`) using `getFtsLanguage()` at apply-time
- Handler-based rather than literal SQL because the language is determined at runtime
- Idempotent
- Tested live: 4372 chunks reindexed, Portuguese terms now discoverable

Depends on #580.

### #582 — `feat(cli): gbrain reindex-search-vector for on-demand FTS rebuild`

v33 stamps once. If you change `GBRAIN_FTS_LANGUAGE` later, you need a way to re-apply triggers + backfill without re-running the migration.

This PR:

- Adds `gbrain reindex-search-vector [--language pt_br] [--dry-run] [--json] [--yes]`
- Modeled on the existing `reindex-code` command (same flag conventions, same JSON envelope)
- Backfills 2782 pages + 4372 chunks in 8.2s on a real brain

Depends on #581.

### #583 — `feat(embed): support local models + configurable dims/cost via GBRAIN_EMBED_*`

The largest one. Embedding service hardcodes model, dims, baseURL, API key, batch size, and cost. For users hitting OpenAI rate limits, running air-gapped, or using cheaper alternatives (Cohere v3, Together's BGE, Ollama's nomic-embed at $0), there's no escape hatch.

This PR:

- Adds `GBRAIN_EMBED_{MODEL,DIMENSIONS,URL,KEY,COST_PER_1K,BATCH,MAX_CHARS}`
- Skips the OpenAI-specific `dimensions` request param when targeting a custom baseURL (Ollama and most local servers reject it)
- Schema migration v33 that resizes `content_chunks.embedding` when the env dim differs from default — but only if no embeddings exist yet (pgvector can't cast between dims, so silent resize would corrupt data; refuses with actionable error otherwise)
- Keeps the old `EMBEDDING_MODEL`/`DIMENSIONS`/`COST_PER_1K_TOKENS` exports as `@deprecated` module-load snapshots so all 12 existing callers work unchanged

Independent of #580–#582 (different surface, different migration version conflict to resolve at merge time).

## Shared design principles

Across all four:

- **Defaults match pre-PR behavior exactly.** All-unset env = byte-identical behavior.
- **Validate before trusting.** Regex on FTS config names, regex on model ids, URL parsing on endpoints, range clamps on numerics. Invalid values fall back to default with a one-time warning so a typo can't silently corrupt the brain.
- **Schema changes are gated.** v33 (in #581) is structural and idempotent. v33 (in #583, will need renumbering on merge) refuses to act if it would lose data.
- **Tests with the same shape as existing ones** — `bun:test`, no new dependencies.

## Merge order suggestion (no rush)

If you find them useful at all:

1. #580 (independent, smallest)
2. #581 (depends #580)
3. #582 (depends #581)
4. #583 (independent, but its migration is also numbered v33 — happy to renumber to v34 once the others land)

## A note on scope

I deliberately kept each PR focused. There's a longer wishlist that didn't make it in:

- Cost-table per provider (Together, Cohere, Voyage) — the env var is fine for single-provider setups, a table would help multi-tenant
- Embedding endpoint health probe at startup (so a misconfigured `GBRAIN_EMBED_URL` fails fast instead of at first sync)
- A `gbrain config` subcommand that prints the resolved config (env > defaults) for debugging

If any of those would land better than the current PR shape, let me know and I'll restructure.

## And again — thank you

The codebase made all of this possible. The migration framework with named handlers, the engine interface, the JSON envelopes on every CLI command, the existence of `reindex-code` to model `reindex-search-vector` after — none of this required guesswork. I only had to look for the existing pattern and follow it.

Whether or not these PRs land as-is, gbrain is going to keep being my brain. ❤️

— Rafael ([@rafaelreis-r](https://github.com/rafaelreis-r))


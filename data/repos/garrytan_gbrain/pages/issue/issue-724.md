---
title: >-
  gbrain migrate should preserve provider_base_urls / embedding_model /
  embedding_dimensions
type: issue
slug: issue-724
createdAt: '2026-05-07T23:13:15Z'
number: 724
state: open
labels: []
author: PascalWagner
assignees: []
comments: 0
created_at: '2026-05-07T23:13:15Z'
url: 'https://github.com/garrytan/gbrain/issues/724'
---
# gbrain migrate should preserve provider_base_urls / embedding_model / embedding_dimensions

**State**: open | **Labels**: none
**Author**: PascalWagner | **Comments**: 0

## Problem

After `gbrain migrate --to supabase`, the resulting `~/.gbrain/config.json` is rewritten with only `engine` + `database_url`. Any custom `provider_base_urls`, `embedding_model`, and `embedding_dimensions` set previously in the config file are silently dropped.

This breaks setups that route through OpenRouter (or any other openai-compatible proxy) via the `litellm` recipe — after migrate, requests start hitting the default endpoints instead and fail with the wrong API key.

## Repro

1. Set up `~/.gbrain/config.json` with `provider_base_urls.litellm = "https://openrouter.ai/api/v1"` and `GBRAIN_EMBEDDING_MODEL=litellm:openai/text-embedding-3-small` (or persisted in config).
2. Verify `gbrain embed --stale` works — traffic flows through OpenRouter.
3. Run `gbrain migrate --to supabase --url postgresql://...`.
4. After completion, `cat ~/.gbrain/config.json` — `provider_base_urls` is gone.
5. `gbrain embed --stale` now fails with a 401 from `api.openai.com` (because OPENAI_API_KEY is actually an OpenRouter key).

## Expected

`gbrain migrate` should preserve all top-level config keys other than `engine` / `database_url` / `database_path` from the source config. Equivalently: merge the new engine config INTO the existing file, don't replace it.

## Proposed fix

In `gbrain migrate`, instead of writing a fresh `{engine, database_url}`, load the existing config, update only the engine-related fields, and persist the merged object.

Happy to send a PR if helpful — small change in `src/cli.ts` migrate handler.

## Version

`gbrain 0.28.3`, observed on macOS 15 with PGLite → Supabase migration.

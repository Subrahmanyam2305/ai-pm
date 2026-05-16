---
title: 'perf: parallelize hybrid search pipeline'
type: pr
slug: pr-8
createdAt: '2026-04-09T13:29:05Z'
number: 8
state: closed
merged: false
author: irresi
reviewers: []
created_at: '2026-04-09T13:29:05Z'
url: 'https://github.com/garrytan/gbrain/pull/8'
base: master
head: feat/hybrid-search-parallelization
---
# PR #8: perf: parallelize hybrid search pipeline

**State**: closed
**Author**: irresi
**Changes**: +undefined/-undefined across undefined files
**Branch**: feat/hybrid-search-parallelization → master

## Summary

- Parallelize keyword search with embed+vector pipeline (keyword has no embedding dependency)
- Parallelize query expansion with original query embedding (original doesn't depend on Haiku expansion)
- Use `embedBatch()` for expanded queries instead of individual `embed()` calls (reduces API round-trips)

## Expected Impact

- ~100-1000ms latency reduction per hybrid search call depending on expansion usage
- 1 fewer OpenAI API call when query expansion is active
- Behavior is identical — only execution order changes

## Test plan

- [x] `bun test` — 128 pass, 0 fail
- [x] E2E with Docker Postgres — 47 pass, 0 fail
- [x] Verify with `OPENAI_API_KEY` set (Tier 2 skills tests)


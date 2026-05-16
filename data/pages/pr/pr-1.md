---
title: 'feat: GBrain v0.1.0 — Postgres-native personal knowledge brain'
type: pr
slug: pr-1
createdAt: '2026-04-05T19:27:33Z'
number: 1
state: closed
merged: true
author: garrytan
reviewers: []
created_at: '2026-04-05T19:27:33Z'
merged_at: '2026-04-05T19:48:10Z'
url: 'https://github.com/garrytan/gbrain/pull/1'
base: master
head: garrytan/gbrain-product-idea
---
# PR #1: feat: GBrain v0.1.0 — Postgres-native personal knowledge brain

**State**: closed (merged)
**Author**: garrytan
**Changes**: +undefined/-undefined across undefined files
**Branch**: garrytan/gbrain-product-idea → master

## Summary

GBrain v0.1.0: a personal knowledge brain backed by Postgres + pgvector with world-class hybrid search.

**Foundation**
- Pluggable `BrainEngine` interface with full `PostgresEngine` implementation
- Postgres schema with pgvector HNSW, trigger-based tsvector (spans timeline_entries), pg_trgm fuzzy slug matching
- Markdown parser with frontmatter, compiled_truth/timeline splitting, round-trip serialization

**Search**
- 3-tier chunking: recursive (delimiter-aware), semantic (Savitzky-Golay), LLM-guided (Claude Haiku)
- Hybrid search: vector + keyword merged via Reciprocal Rank Fusion
- Multi-query expansion via Claude Haiku (2 alternative phrasings)
- 4-layer dedup: by source, cosine similarity >0.85, type diversity 60% cap, per-page cap

**CLI + MCP**
- 25+ CLI commands covering CRUD, search, import/export, links, tags, timeline, versions, health, config
- MCP stdio server with 20 tools mirroring all CLI operations
- Smart slug resolution via pg_trgm for reads

**Skills + Docs**
- 6 fat markdown skills: ingest, query, maintain, enrich, briefing, migrate
- ClawHub manifest for skill distribution
- Full design docs: GBRAIN_V0 spec, ENGINES.md (pluggable architecture), SQLITE_ENGINE.md

**Security fixes from adversarial review**
- revertToVersion: added page_id check preventing cross-page data corruption
- traverseGraph: UNION instead of UNION ALL for cycle safety
- embedAll: preserve all chunks when embedding stale subset
- embedding: throw on retry exhaustion instead of returning zero vectors
- putPage: slug validation preventing path traversal on export

## Test Coverage
19 tests passing (markdown parsing + round-trip serialization, recursive chunker splitting + overlap + sizing)

## Pre-Landing Review
5 critical/high issues found and fixed from adversarial review. 0 remaining.

## Test plan
- [x] `bun test` passes (19 tests, 0 failures)
- [x] `gbrain --help` prints usage
- [x] `gbrain --tools-json` outputs tool discovery JSON

🤖 Generated with [Claude Code](https://claude.com/claude-code)

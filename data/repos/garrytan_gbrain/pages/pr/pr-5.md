---
title: 'feat: OpenClaw plugin — Phase 1 core search'
type: pr
slug: pr-5
createdAt: '2026-04-07T15:33:15Z'
number: 5
state: closed
merged: false
author: garrytan
reviewers: []
created_at: '2026-04-07T15:33:15Z'
url: 'https://github.com/garrytan/gbrain/pull/5'
base: master
head: wintermute/openclaw-plugin-support
---
# PR #5: feat: OpenClaw plugin — Phase 1 core search

**State**: closed
**Author**: garrytan
**Changes**: +undefined/-undefined across undefined files
**Branch**: wintermute/openclaw-plugin-support → master

OpenClaw plugin that makes GBrain semantically searchable via native agent tools. Lives in openclaw-plugin/ alongside the main Postgres-based GBrain product.

Tools:
- gbrain_query: semantic search with scope filtering and compiled truth awareness
- gbrain_resolve: entity resolution via exact match, aliases, and embedding similarity

Infrastructure:
- Smart chunking: frontmatter+summary (high weight), compiled truth body, optional timeline
- Voyage API embeddings (1024-dim) with batch support
- SQLite storage with brute-force cosine similarity (portable, zero deps)
- Git-based incremental sync (polls HEAD every 30s)
- Background watcher service via api.registerService()
- CLI: openclaw gbrain status/reindex/query/resolve

Stack: TypeScript ESM, better-sqlite3, gray-matter, @sinclair/typebox

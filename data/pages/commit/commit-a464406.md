---
title: 'fix: 7 bug fixes from Issue #9 and #22'
type: commit
slug: commit-a464406
createdAt: '2026-04-10T17:37:55Z'
sha: a46440633846ac058041b6f33b0c1601437481aa
short_sha: a464406
author: garrytan
date: '2026-04-10T17:37:55Z'
message: >-
  fix: 7 bug fixes from Issue #9 and #22


  - fix(mcp): use ListToolsRequestSchema/CallToolRequestSchema instead of string
  literals (Issue #9, PR #25)

  - fix(mcp): handleToolCall reads dry_run from params instead of hardcoding
  false (#22 Bug #11)

  - fix(search): keyword search returns best chunk per page via DISTINCT ON, not
  all chunks (#22 Bug #8)

  - fix(search): dedup layer 1 keeps top 3 chunks per page instead of collapsing
  to 1 (#22 Bug #12)

  - fix(engine): transaction uses scoped engine via Object.create, no shared
  state mutation (#22 Bug #2)

  - fix(engine): upsertChunks uses UPSERT instead of DELETE+INSERT, preserves
  existing embeddings (#22 Bug #1)

  - fix(slugs): validateSlug normalizes to lowercase, pathToSlug lowercases
  consistently (#22 Bug #4)

  - schema: add unique index on content_chunks(page_id, chunk_index) for UPSERT
  support

  - schema: add access_tokens and mcp_request_log tables via migration


  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/a46440633846ac058041b6f33b0c1601437481aa
---
# fix: 7 bug fixes from Issue #9 and #22

**Author**: Garry Tan
**Date**: 2026-04-10T17:37:55Z
**SHA**: a46440633846ac058041b6f33b0c1601437481aa


- fix(mcp): use ListToolsRequestSchema/CallToolRequestSchema instead of string literals (Issue #9, PR #25)
- fix(mcp): handleToolCall reads dry_run from params instead of hardcoding false (#22 Bug #11)
- fix(search): keyword search returns best chunk per page via DISTINCT ON, not all chunks (#22 Bug #8)
- fix(search): dedup layer 1 keeps top 3 chunks per page instead of collapsing to 1 (#22 Bug #12)
- fix(engine): transaction uses scoped engine via Object.create, no shared state mutation (#22 Bug #2)
- fix(engine): upsertChunks uses UPSERT instead of DELETE+INSERT, preserves existing embeddings (#22 Bug #1)
- fix(slugs): validateSlug normalizes to lowercase, pathToSlug lowercases consistently (#22 Bug #4)
- schema: add unique index on content_chunks(page_id, chunk_index) for UPSERT support
- schema: add access_tokens and mcp_request_log tables via migration

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

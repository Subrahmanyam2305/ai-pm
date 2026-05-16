---
title: >-
  MCP search/query responses exceed token cap on common-term queries (--limit 20
  → 90KB persisted to disk)
type: issue
slug: issue-946
createdAt: '2026-05-13T03:47:29Z'
number: 946
state: closed
labels: []
author: upcechet
assignees: []
comments: 1
created_at: '2026-05-13T03:47:29Z'
closed_at: '2026-05-13T04:06:30Z'
url: 'https://github.com/garrytan/gbrain/issues/946'
---
# MCP search/query responses exceed token cap on common-term queries (--limit 20 → 90KB persisted to disk)

**State**: closed | **Labels**: none
**Author**: upcechet | **Comments**: 1

## Summary
`mcp__gbrain__search` and `mcp__gbrain__query` with `--limit 20` and a common term (e.g., "permission", "user") produce 60-90KB responses that exceed Claude Code's MCP tool output cap. The response gets persisted to disk and the agent has to read it back, doubling the round-trip cost. Effectively forces all agent MCP queries to `limit ≤ 5`.

## Environment
- gbrain 0.28.12
- macOS 26.5
- Engine: Postgres on Supabase
- Transport: stdio MCP

## Repro
```jsonc
{"name":"search","arguments":{"query":"user","limit":20}}
// → response is 58.8KB, exceeds MCP tool output cap, persists to disk for read-back

{"name":"query","arguments":{"query":"permission","limit":20}}
// → response is 90KB, same outcome
```

## Impact
- Agents must pre-emptively pass `limit ≤ 5` for any common-term search or pay the read-back cost.
- Useful queries that legitimately need more candidates (e.g., "find all docs about permissions, I'll re-rank in my context") become expensive.
- Discoverability suffers: an agent that wants to scan 20 candidates and pick the most relevant has to do 4× sequential queries with offset.

## Suggested
Server-side options:
1. **`detail` parameter respected**: `detail: "low"` should return slugs + scores + ≤1 line of preview each, sized for agent consumption. Currently `detail: medium` is the practical max but already too large at limit=20.
2. **Chunk-preview truncation**: cap each result's snippet to ≤200 chars when `limit > 5`.
3. **Pagination headers**: when result set is large, return first N + a continuation token instead of the full payload.

The MCP transport has a hard cap; the tool should fit inside it for reasonable parameter ranges, not force callers to discover the limit empirically.

## Workaround
Document `limit ≤ 5` as the recommended ceiling for MCP `search` / `query` calls in the README and the tool descriptions.

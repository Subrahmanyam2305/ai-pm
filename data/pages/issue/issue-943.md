---
title: >-
  MCP query silently returns [] on natural-language phrasings; identical keyword
  form returns score 0.99
type: issue
slug: issue-943
createdAt: '2026-05-13T03:46:52Z'
number: 943
state: closed
labels: []
author: upcechet
assignees: []
comments: 1
created_at: '2026-05-13T03:46:52Z'
closed_at: '2026-05-13T04:06:23Z'
url: 'https://github.com/garrytan/gbrain/issues/943'
---
# MCP query silently returns [] on natural-language phrasings; identical keyword form returns score 0.99

**State**: closed | **Labels**: none
**Author**: upcechet | **Comments**: 1

## Summary
`mcp__gbrain__query` returns an empty array (`[]`) for natural-language questions whose content is well-indexed and returns top-1 hits at 0.99+ relevance when reissued as keywords. The empty result carries no diagnostic, "did you mean", or threshold note — it looks indistinguishable from "the brain has no relevant content," which is the wrong inference.

This is the highest-impact agent UX failure: agents default to phrasing queries as sentences, see `[]`, and fall back to Grep / give up — never discovering content that's actually indexed at 0.99 relevance.

## Environment
- gbrain 0.28.12
- macOS 26.5 (Darwin 25.5.0, arm64)
- Engine: Postgres on Supabase
- Transport: stdio MCP via Claude Code

## Repro
```jsonc
// Natural-language form → []
{"name":"query","arguments":{"query":"How does the EHS GUARD permission system enforce LBAC for hazards and which middleware layer applies it?"}}
// → []

{"name":"query","arguments":{"query":"core-service integration API authentication, rate limiting and tenant scoping"}}
// → []

{"name":"query","arguments":{"query":"GUARD-672 system roles API interceptor rationale"}}
// → []
```

Same content, keyword form:
```jsonc
{"name":"query","arguments":{"query":"LBAC location based access control"}}
// → docs/superpowers/specs/2026-04-08-permission-lbac-consistency-design  (score: 0.99968546628952)
//   docs/permissions-audit-2026-04-07                                       (score: 0.911878526210785)
```

In an evaluation of 9 query calls, **5 returned `[]`** when phrased as natural-language sentences. After reissuing the same intent in 2-5 keywords, hit rate jumped to 100%.

## Expected
Either:
1. Return the same top hits with their actual scores (let the caller threshold), OR
2. Return `[]` only when there genuinely are no chunks above some confidence floor — and surface that floor in the response

## Actual
Empty array, no metadata, no fallback to keyword tokenization.

## Hypotheses
Most likely the multi-query expansion / hybrid reranker is filtering all candidates below a hardcoded threshold when the natural-language form pushes vector scores down (longer queries → diluted embeddings, mismatched embedding space against short doc chunks). Worth testing whether disabling `expand` or lowering the threshold restores hits.

## Impact
- AI agents see `[]` → assume no data → fall back to Grep → never use the brain. This is the dominant interaction pattern and it fails closed.
- Documented "ask gbrain in natural language" UX doesn't work; users must learn to phrase as keywords (which is the opposite of what semantic search should provide).
- Compounds with #784/#891: even if scoping worked, the dominant query pattern silently returns nothing.

## Suggested fix
- Don't return `[]` without surfacing top-K scores (even if below threshold). A `top_score: 0.3, threshold: 0.4, hidden: 12` response is far more recoverable than `[]`.
- Or: fall back to keyword search when hybrid returns nothing, label results as `"mode": "keyword-fallback"`.

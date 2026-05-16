---
title: >-
  think over MCP returns 'no LLM available' — ANTHROPIC_API_KEY not threaded
  through stdio transport
type: issue
slug: issue-945
createdAt: '2026-05-13T03:47:27Z'
number: 945
state: closed
labels: []
author: upcechet
assignees: []
comments: 1
created_at: '2026-05-13T03:47:27Z'
closed_at: '2026-05-13T04:06:27Z'
url: 'https://github.com/garrytan/gbrain/issues/945'
---
# think over MCP returns 'no LLM available' — ANTHROPIC_API_KEY not threaded through stdio transport

**State**: closed | **Labels**: none
**Author**: upcechet | **Comments**: 1

## Summary
`mcp__gbrain__think` returns `{"answer": "(no LLM available — set ANTHROPIC_API_KEY or pass client)", "warnings": ["NO_ANTHROPIC_API_KEY"]}` over the stdio MCP transport, even when the wrapping Claude Code session has full LLM capability. The "synthesis flagship" tool is non-functional for any MCP caller.

## Environment
- gbrain 0.28.12
- macOS 26.5
- Engine: Postgres on Supabase
- Transport: stdio MCP via Claude Code
- ANTHROPIC_API_KEY: not set in user's shell (intentionally — Claude Code provides the LLM context)

## Repro
```jsonc
{"name":"think","arguments":{"question":"Why did we choose granular permissions over a 5-row visual grouping for the custom-roles wizard?"}}

// response
{
  "answer": "(no LLM available — set ANTHROPIC_API_KEY or pass client)",
  "warnings": ["NO_ANTHROPIC_API_KEY"],
  "evidence": [ /* still returns relevant pages */ ]
}
```

The retrieval portion works (evidence is populated). The synthesis step is what breaks.

## Impact
- `think` is the documented multi-hop synthesis primitive ("cited answer with conflict + gap analysis"). It's the one tool that promises to do real reasoning over the corpus instead of just retrieval. Over MCP, it's a no-op.
- Agents fall back to manually pulling pages via `query` and synthesizing in their own context — which is what they'd do without gbrain at all.

## Hypotheses
This is the same `ctx`-not-threaded family as #713 (`whoami` unknown_transport). The MCP server doesn't get the calling Claude Code session's LLM credentials. Two design choices:
1. **Bring-your-own-key**: gbrain MCP server reads `ANTHROPIC_API_KEY` from its own env at startup (won't work for Claude Code MCP since the CC parent doesn't propagate it down)
2. **Per-call client**: accept a `client_id` / `model` arg from the MCP caller and route through it (cleaner but bigger contract)

## Expected
Either:
- Document that `think` requires `ANTHROPIC_API_KEY` to be set in gbrain server env (and the auto-launched stdio server picks it up from user's shell)
- Or accept a `model` arg + route synthesis through whatever LLM the MCP caller designates

## Actual
Silent degrade to "evidence-only" mode with a one-line warning that's easy to miss in a 50KB response.

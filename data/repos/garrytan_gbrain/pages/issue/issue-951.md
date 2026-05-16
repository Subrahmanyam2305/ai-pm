---
title: >-
  put_page over MCP skips auto_links + auto_timeline (reason: "remote") — agent
  writes cannot grow the graph
type: issue
slug: issue-951
createdAt: '2026-05-13T04:07:17Z'
number: 951
state: closed
labels: []
author: brunocechet
assignees: []
comments: 1
created_at: '2026-05-13T04:07:17Z'
closed_at: '2026-05-13T04:58:24Z'
url: 'https://github.com/garrytan/gbrain/issues/951'
---
# put_page over MCP skips auto_links + auto_timeline (reason: "remote") — agent writes cannot grow the graph

**State**: closed | **Labels**: none
**Author**: brunocechet | **Comments**: 1

## Summary
Every `mcp__gbrain__put_page` response shows `auto_links: {skipped: "remote"}` and `auto_timeline: {skipped: "remote"}`. Agents writing pages via MCP cannot participate in `[[wikilink]]` extraction or timeline reconciliation, so `brain_score`'s graph dimensions stay at 0 from agent activity. The 25-point graph contribution to brain_score only ever comes from human CLI usage.

## Environment
- gbrain 0.28.12
- macOS 26.5
- Engine: Postgres on Supabase
- Transport: stdio MCP

## Repro
```jsonc
{"name":"put_page","arguments":{"slug":"test-evaluation-2026-05-13","content":"# Test\n\nMentioning [[some-other-page]] and the date 2026-05-13."}}

// response includes:
{
  "auto_links":    {"skipped": "remote"},
  "auto_timeline": {"skipped": "remote"},
  "writer_lint":   {"skipped": "flag_disabled"}
}
```

CLI `gbrain put` (same content, same brain) DOES run the extractors. The skip is purely transport-gated.

## Impact
- Agent-authored pages are graph-disconnected. They contribute to embedding coverage but never to `link_count` or `timeline_entry_count`.
- `brain_score` is stuck at 45/100 (the embed+dead-links ceiling without graph) for agent-only workflows.
- The "agents are first-class brain citizens" promise breaks: agents see results from human-curated pages but cannot meaningfully add to the graph themselves.
- Compounds with the fact that `gbrain extract` doesn't recover this — extract walks `--source fs` which doesn't see DB-only agent writes anyway.

## Expected
Either:
1. Run extractors regardless of transport (parse `[[wikilinks]]` in the markdown body — there's nothing transport-specific about that operation), OR
2. Surface this as a feature flag the agent can opt into (`auto_links: true` argument), with clear docs that it's off by default for remote callers and why.

## Actual
Silently skipped with reason `"remote"`. No way to opt in. No documentation surfacing this asymmetry.

## Suggested
The skip predicate appears to be `ctx.transport === "remote"`. Remove that gate or make it overridable. Wikilink parsing is pure-function over markdown body — there's no security or trust reason to require local transport.

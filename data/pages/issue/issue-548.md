---
title: 'Add format: snippets parameter to query op for cheaper agent discovery loops'
type: issue
slug: issue-548
createdAt: '2026-04-30T20:17:50Z'
number: 548
state: open
labels: []
author: SeanGearin
assignees: []
comments: 0
created_at: '2026-04-30T20:17:50Z'
url: 'https://github.com/garrytan/gbrain/issues/548'
---
# Add format: snippets parameter to query op for cheaper agent discovery loops

**State**: open | **Labels**: none
**Author**: SeanGearin | **Comments**: 0

Hi, Garry — using gbrain in an MCP-driven agent deployment and ran into a shape question. Curious if this is a real gap or if I'm missing something already in the API.

The pattern: in agent loops, the most common use of gbrain_query is the "what's relevant?" probe — agent gets a question, queries the brain to figure out which pages matter, then fetches the ones it needs in full via gbrain_get. For that probe step, the agent doesn't need the full chunk text — just slug, score, maybe a one-line summary, source.

The current shape: gbrain_query always returns full chunk_text (typically 2-4K chars per chunk). At default limit: 20, a single query is 30-60K tokens of payload. The existing detail: low | medium | high parameter filters chunk type (compiled-truth vs all) but not chunk size.
What I noticed: the CLI already shows a terse form — 1. concepts/do-things-that-dont-scale (score: 0.94) / PG's argument that... / [Source: paulgraham.com, 2013-07-01]. That shape is exactly what an agent wants at the discovery step. It just isn't exposed via the MCP/op surface.

Proposal: new optional param format: 'full' | 'snippets' (or whatever name fits the codebase). Default full = current behavior, no breaking change. snippets returns slug + score + ≤200-char summary + source, no chunk_text. ~10x smaller payload for the same discovery-step usefulness.

Before I write a PR:

Is this already on the roadmap or in flight?
Preferred parameter name? (format, compact, verbosity, something else?)
Where does the CLI's one-line summary get derived — would prefer to reuse that path rather than duplicate logic.
Anything obvious I'm missing about why the API is shaped this way today?

Happy to draft the PR if you're open to it — wanted to validate the direction before burning cycles on implementation.
Context: surfaced while diagnosing chat-window pressure in a production agent deployment using gbrain via MCP proxy. Full proposal with implementation sketch + test plan is drafted if useful, but figured a short issue first is the right shape.
Thanks for shipping gbrain — it's load-bearing for what we're building.
— Sean

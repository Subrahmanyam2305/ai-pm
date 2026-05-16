---
title: 'Proposal: explore a native recall layer inspired by newer context systems'
type: issue
slug: issue-1000
createdAt: '2026-05-14T22:33:05Z'
number: 1000
state: open
labels: []
author: flamerged
assignees: []
comments: 0
created_at: '2026-05-14T22:33:05Z'
url: 'https://github.com/garrytan/gbrain/issues/1000'
---
# Proposal: explore a native recall layer inspired by newer context systems

**State**: open | **Labels**: none
**Author**: flamerged | **Comments**: 0

I came across newer context/memory tools like HydraDB, and they seem to point at an interesting product/API direction: memory is not just vector search, and recall is not just “nearest chunks.” Their framing combines long-term memory, graph context, metadata scoping, user/agent preferences, recency, async ingestion, and explainable context assembly.

GBrain already has many of the hard pieces locally: hybrid search, embeddings, graph links, timelines, MCP tools, eval capture, and a local-first Postgres/PGLite engine. So this is not a request to replace GBrain’s storage layer or add HydraDB as a dependency. It is more of an exploratory question:

Could GBrain expose a more explicit native “recall layer” on top of its existing primitives?

**What problem does this solve?**

Right now, users can search/query GBrain, and the engine already combines keyword, vector, graph, and ranking signals. But the user-facing mental model is still mostly “search my brain.”

A recall layer could make the product feel more like:

- remember durable user/project preferences
- retrieve relevant knowledge and memories separately
- include graph context when useful
- scope recall by workspace/project/agent/person
- support fast vs deeper “thinking” retrieval modes
- show why something was recalled
- improve over time through evals and feedback

In other words: move from “hybrid search over stored pages” toward “context assembly for agents.”

**What does the solution look like?**

Maybe something like:

```ts
brain.recall({
  query,
  mode: "fast" | "thinking",
  scopes: ["project", "user", "workspace"],
  includeGraphContext: true,
  includePreferences: true,
  recencyBias,
  metadataFilters,
  maxResults
})
```

Internally, this could compose existing GBrain pieces rather than replace them:

- keyword + vector search
- graph/backlink expansion
- timeline/recency signals
- metadata filters
- memory/preference records
- eval capture
- reranking/context packing

One small first step could be to add a higher-level `recall()` API that wraps existing hybrid search and returns a structured context packet, not just search results.

A second step could be first-class memory types:

- `knowledge`: source-backed docs/pages/chunks
- `preferences`: user or agent preferences
- `decisions`: project/team decisions
- `events`: timeline facts
- `corrections`: superseded or invalidated memories

A later step could add recall traces, so users can inspect why a result appeared:

- keyword score
- vector score
- graph boost
- recency boost
- preference match
- metadata filter match
- final fused rank

**Alternatives considered**

One alternative would be integrating HydraDB directly, but that seems like the wrong first move for GBrain. GBrain’s local-first Postgres/PGLite architecture is a major part of its appeal, and it already has much of the necessary retrieval machinery.

Another alternative would be to keep this entirely inside the current `query`/hybrid search path. That may be enough, but a named recall layer might make the concept easier to expose through MCP, docs, evals, and agent-facing APIs.

**Non-goals**

This does not need to mean:

- adding HydraDB as a dependency
- replacing pgvector/PGLite/Postgres
- moving away from local-first operation
- rewriting the engine layer
- turning GBrain into a hosted service

The interesting part is the product/API direction: making GBrain’s existing search, graph, timeline, and eval machinery feel like an intentional memory/recall system for agents.

**Open questions**

- Would `recall()` be meaningfully different from today’s `query`/hybrid search path?
- Should preferences and durable memories be modeled separately from normal pages/chunks?
- Should graph context be returned as a structured part of the response?
- Should GBrain support fast/deep recall modes?
- Could recall traces become part of BrainBench/eval workflows?
- Is this better as a new API surface, a new MCP tool, or just an evolution of existing query behavior?

Curious if this direction fits the GBrain roadmap. HydraDB is a useful external signal here, but the stronger idea may be: GBrain can provide a local-first, inspectable version of this richer agent recall model using primitives it already has.


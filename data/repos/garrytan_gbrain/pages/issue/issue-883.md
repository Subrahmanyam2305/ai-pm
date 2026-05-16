---
title: Add optional PageIndex/OpenKB-style retrieval and compiler path
type: issue
slug: issue-883
createdAt: '2026-05-11T17:43:41Z'
number: 883
state: open
labels: []
author: codxt
assignees: []
comments: 0
created_at: '2026-05-11T17:43:41Z'
url: 'https://github.com/garrytan/gbrain/issues/883'
---
# Add optional PageIndex/OpenKB-style retrieval and compiler path

**State**: open | **Labels**: none
**Author**: codxt | **Comments**: 0

## Summary

Proposal: add an optional [PageIndex](https://github.com/VectifyAI/PageIndex) / [OpenKB](https://github.com/VectifyAI/OpenKB) path for long-document retrieval and wiki compilation.

This should not replace GBrain's database-backed operating brain. The useful split is narrower:

- GBrain keeps the DB for operations: page registry, graph, jobs, auth, eval, audit, sources, and MCP surfaces.
- PageIndex handles long-document navigation: document trees, page ranges, figures, tables, and section-level evidence.
- OpenKB informs the compiler pattern: raw docs become summaries, concept drafts, backlinks, index updates, and log entries.

The problem is not that chunks and vectors are useless. They are useful for short notes, fuzzy recall, and cold starts. The problem is making them the default shape for every document.

## Why this matters

GBrain already has the hard parts of an agent brain runtime: skills, resolver, MCP/CLI/API, typed graph, jobs, eval, import/export, and brain-first workflows.

The current hybrid retrieval path is still useful, but long professional documents expose a different retrieval problem. A filing, contract, manual, book, deck, or table-heavy report is usually not best represented as a pile of embedding chunks. Structure matters: headings, exhibits, tables, figures, page ranges, and cross-references.

PageIndex gives a better primitive for those sources: build a document tree, let the agent reason over the tree, then fetch tight page ranges. OpenKB shows the companion compiler loop: raw documents become summaries, concept pages, cross-links, index, and log.

## Proposed direction

Add a retrieval-provider layer:

```ts
interface RetrievalProvider {
  id: string
  canHandle(query, context): Promise<boolean>
  retrieve(query, context): Promise<RetrievalEvidence[]>
}
```

Initial providers:

- `markdown`: current page/wiki lookup
- `graph`: typed-link and backlink traversal
- `pageindex`: long documents and page-range retrieval
- `code`: Cathedral/code-symbol search
- `vector`: fallback, not the default for every source

Then make query routing explicit:

```text
query
  -> route
  -> compiled wiki / graph / PageIndex / code / vector fallback
  -> answer with citations
```

## Smallest useful MVP

A first version could avoid changing the default query path:

1. Add a `pageindex build` command that writes a tree manifest for one document.
2. Add a `pageindex query` command that returns page-range evidence.
3. Add no automatic routing yet.
4. Add one eval fixture comparing current hybrid retrieval vs PageIndex on a long document.

If that works, routing can come later.

## Suggested implementation path

### 1. Add a PageIndex adapter

Commands:

```bash
gbrain pageindex build <file-or-doc-id>
gbrain pageindex query <doc-id> "<question>"
gbrain sources add <path> --strategy pageindex
```

Store the tree and extracted page assets under a deterministic path:

```text
.gbrain/indexes/pageindex/<doc-id>/tree.json
.gbrain/indexes/pageindex/<doc-id>/pages/
.gbrain/indexes/pageindex/<doc-id>/images/
```

The DB stores metadata only: `doc_id`, `source_id`, `raw_path`, `content_hash`, `mime_type`, `page_count`, `index_kind`, `index_path`, and `status`.

### 2. Add router support

`gbrain query` should choose PageIndex when a query points at a long document, or when the relevant source is `index_kind=pageindex`.

### 3. Add an OpenKB-style compiler mode

Do not take a hard dependency on OpenKB at first. Copy the pattern, not the product:

```text
raw document
  -> summary draft
  -> concept create/update plan
  -> concept drafts
  -> backlinks
  -> index/log update
  -> human or agent acceptance gate
```

Generated concept pages should land as drafts unless the install explicitly allows canonical writes.

### 4. Keep vectors as fallback

Vectors still make sense for short notes, semantic recall, cold-start search before summaries exist, and fuzzy lookup. They should not be the mandatory retrieval substrate for every long document.

## Evaluation

Before making this default, compare four routes:

- current GBrain hybrid retrieval
- PageIndex only
- compiled wiki only
- router: wiki + graph + PageIndex + vector fallback

Measure:

- answer accuracy
- citation precision
- page-range precision
- latency
- token cost
- index/build cost
- maintenance cost after source changes
- failure type

Pass condition:

The router improves long-document accuracy and citation precision without increasing median cost or latency for short wiki/entity queries.

## Non-goals

- Do not replace GBrain with OpenKB.
- Do not make PageIndex the whole brain.
- Do not remove the graph, jobs, eval, MCP/API, auth, skills, or resolver.
- Do not make LLM tree search the default for simple slug, tag, graph, or timeline queries.
- Do not auto-rewrite canonical pages from OpenKB-style synthesis.

## Why this fits GBrain

This makes GBrain less dependent on the weakest part of classic RAG while keeping the parts that make it distinct.

Target shape:

```text
OpenKB/PageIndex = document intelligence layer
GBrain = operating brain runtime
```

The DB remains the operating substrate. PageIndex becomes an optional evidence path for documents where structure matters more than chunk similarity.

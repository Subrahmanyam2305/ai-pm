---
title: Thoughts on PageIndex/OpenKB for GBrain?
type: issue
slug: issue-807
createdAt: '2026-05-10T13:13:15Z'
number: 807
state: closed
labels: []
author: codxt
assignees: []
comments: 0
created_at: '2026-05-10T13:13:15Z'
closed_at: '2026-05-11T17:50:15Z'
url: 'https://github.com/garrytan/gbrain/issues/807'
---
# Thoughts on PageIndex/OpenKB for GBrain?

**State**: closed | **Labels**: none
**Author**: codxt | **Comments**: 0

Hi Garry,

Have you looked at VectifyAI's PageIndex or OpenKB projects?

- PageIndex: https://github.com/VectifyAI/PageIndex
- Docs: https://docs.pageindex.ai/
- OpenKB: https://github.com/VectifyAI/OpenKB
- Blog: https://pageindex.ai/blog

I am asking because they seem adjacent to problems GBrain already cares about, especially the limits of naive "chat with files" and vector-only RAG.

PageIndex takes a tree/search-path approach to long documents and file systems. Instead of relying mainly on embedding similarity, it gives the model a structured index and lets it reason about where to look. That seems relevant to long PDFs, books, repos, and messy corpora.

OpenKB looks closer to Karpathy's LLM Knowledge Base pattern: raw sources get compiled into a maintained Markdown wiki with summaries, concepts, reports, index/log files, linting, and query workflows.

GBrain already has a stronger and more operational model: compiled truth, append-only timelines, hybrid retrieval, graph search, fat skills, MCP, and agent-maintained memory. I am not suggesting replacing that architecture.

The question is whether PageIndex/OpenKB are worth reviewing as adjacent work, and whether any part of them belongs in GBrain's roadmap. A few possible angles:

- optional PageIndex-style tree retrieval for long documents or books
- import/migration support for OpenKB-style Markdown wiki layouts
- a benchmark comparing GBrain hybrid/graph retrieval with tree traversal on long-document tasks
- a skill that turns an OpenKB wiki into GBrain pages
- a short doc explaining why GBrain's current retrieval model already covers, or intentionally rejects, these patterns

Curious how you see them.

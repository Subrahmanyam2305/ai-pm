---
title: 'feat: PDF ingestion (extend gbrain import beyond markdown)'
type: issue
slug: issue-173
createdAt: '2026-04-17T03:54:20Z'
number: 173
state: open
labels: []
author: nbzy1995
assignees: []
comments: 0
created_at: '2026-04-17T03:54:20Z'
url: 'https://github.com/garrytan/gbrain/issues/173'
---
# feat: PDF ingestion (extend gbrain import beyond markdown)

**State**: open | **Labels**: none
**Author**: nbzy1995 | **Comments**: 0

## Use case

Many personal-brain corpora include PDFs alongside markdown — research papers, books, reports, signed documents. Today `gbrain import <dir>` only picks up `*.md`, so PDFs in the same vault sit dark to search and enrichment.

Concrete: a research-heavy Obsidian vault commonly has a `_literature/` directory with hundreds of papers (in my case, 152). Converting them to markdown out-of-band before each sync is brittle and loses provenance.

## What "good" looks like

`gbrain import ~/vault` should produce searchable pages for both `.md` and `.pdf` files, with the PDF page's source noted in `chunk_source` (e.g. `pdf`) so users can filter / weight differently. Round-trip via `gbrain export` is a non-goal for PDFs (one-way ingest is fine).

## Possible approaches

| Option | Quality | Effort | Notes |
|---|---|---|---|
| `pdftotext` (poppler) | Low | Low | Crude but free, broadly installed; loses layout |
| PyMuPDF (`pymupdf`) | Medium-high | Medium | Python dep; needs subprocess bridge from Bun |
| `marker` (datalab) | High | Medium-high | Layout-aware MD output; Python; HF-model download |
| MS `markitdown` | Medium | Low-medium | MIT license, PDF→MD; still Python under the hood |
| Vendor LLM (Gemini PDF, Claude PDF) | Highest | Lowest code-wise | Costs money, requires API; great for tables/figures |
| Pluggable adapter | n/a | Medium | Same shape as the engine factory: `PDFExtractor` interface, ship `PdftotextExtractor`, let users plug in better ones |

## Suggested direction (for discussion)

A pluggable `PDFExtractor` interface mirroring the new `EmbeddingProvider` shape (PR #172). Ship a minimal `PdftotextExtractor` (MIT-friendly, optional dep), document a clear extension path. Keep the heavy/Python extractors as community plugins — gbrain stays Bun-pure.

Alternative: keep gbrain markdown-only and document a recommended "PDF→MD pre-processor" workflow (e.g., `marker` → output dir → `gbrain import`). Lower scope, but punts on provenance and re-import idempotency.

## Open questions

1. Is PDF ingest in-scope for gbrain core, or expected to be handled externally?
2. If in-scope, is a Bun subprocess bridge to a Python tool acceptable, or must it be JS-only?
3. Should the schema gain a `source_format` column on `content_chunks` to make filtering trivial, or is `chunk_source = 'pdf'` sufficient?

Happy to take a swing at the pluggable adapter approach if there's directional alignment.

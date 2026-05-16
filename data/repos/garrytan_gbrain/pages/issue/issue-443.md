---
title: >-
  addLinksBatch: unnest(::text[]) silently drops rows when content contains
  array-syntax characters
type: issue
slug: issue-443
createdAt: '2026-04-26T09:25:02Z'
number: 443
state: open
labels: []
author: AndreLYL
assignees: []
comments: 0
created_at: '2026-04-26T09:25:02Z'
url: 'https://github.com/garrytan/gbrain/issues/443'
---
# addLinksBatch: unnest(::text[]) silently drops rows when content contains array-syntax characters

**State**: open | **Labels**: none
**Author**: AndreLYL | **Comments**: 0

## Bug

`addLinksBatch` in both `PostgresEngine` and `PGLiteEngine` uses `unnest(::text[])` to batch-insert links. When any slug or context string contains `{`, `}`, `"`, or `,`, PostgreSQL interprets these as text[] array delimiters, producing a malformed array literal. The `unnest()` then yields an empty set and the entire batch INSERT returns zero rows — **with no error raised**.

## Impact

This is a silent data loss bug. In a CJK-heavy vault (~500 pages), approximately 60% of link rows were silently dropped during `gbrain extract links`. The link graph becomes incomplete, degrading search, backlinks, and brain-score accuracy.

Characters that trigger this:
- `{}` — extremely common in JSON snippets, code blocks, template syntax
- `"` — ubiquitous in quoted text, frontmatter, markdown
- `,` — present in nearly all natural language

Any vault with non-ASCII content or code blocks is affected.

## Reproduction

1. Create two pages with slugs containing no special characters
2. Add a link between them with a `context` field containing `{"key": "value"}`
3. Run `gbrain extract links`
4. Observe: the link is not inserted, but no error is logged

## Root Cause

`unnest($1::text[], $2::text[], ...)` requires each parameter to be a valid PostgreSQL text array literal. The postgres-js driver (and PGLite's query interface) serialize JavaScript arrays into the `{elem1,elem2,...}` format. When an element itself contains `{`, `}`, `"`, or `,`, the serialized literal becomes ambiguous and PostgreSQL silently misparses it.

## Suggested Fix

Replace `unnest(::text[])` with individual parameterized INSERTs using scalar `$N` parameters. Scalar parameters are immune to array-syntax parsing. Each link is inserted independently; a missing page only skips that single row.

Tradeoff: more round-trips per batch (N queries instead of 1), but typical batch sizes (50-200 links) complete in <100ms on local PostgreSQL.

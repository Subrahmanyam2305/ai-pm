---
title: >-
  question: is .jsonl file ingestion intentionally unsupported? (skill telemetry
  stays unsearchable in the brain)
type: issue
slug: issue-576
createdAt: '2026-05-03T02:45:46Z'
number: 576
state: open
labels: []
author: kengwei
assignees: []
comments: 0
created_at: '2026-05-03T02:45:46Z'
url: 'https://github.com/garrytan/gbrain/issues/576'
---
# question: is .jsonl file ingestion intentionally unsupported? (skill telemetry stays unsearchable in the brain)

**State**: open | **Labels**: none
**Author**: kengwei | **Comments**: 0

## Question

`gbrain` import / sync paths only walk `*.md` files. Per-skill telemetry that lives as JSONL — e.g. `learnings.jsonl`, `*-reviews.jsonl`, `timeline.jsonl`, `builder-profile.jsonl` from gstack — gets pushed to GitHub via `gstack-brain-sync` but stays unsearchable inside gbrain.

## Why I'm asking

This may be **intentional** design separation:
- Markdown = narrative knowledge (CEO plans, designs, retros) → goes into the brain, indexable, searchable
- JSONL = operational telemetry (learnings, reviews, timeline) → local-format only, skill-consumed

If that's the design, I think it's defensible — the format reflects the data shape and changing it would break append performance, privacy classification, and the consuming skills' parsers.

## What would help

Either:
1. **Document this distinction explicitly** in README or docs so it stops being surprising. ("gbrain indexes Markdown by design; JSONL artifacts in the same repo stay format-of-record but are not ingested. To make JSONL searchable, generate a derived `*.md` summary.")
2. Or, if it's not intentional, add JSONL ingestion (with some structure-extraction strategy: one page per record? one page per file? merge by `key` field?).

## Workaround if intentional

Build a derived-markdown exporter for JSONL data when searchability is needed (don't change the canonical format). I'd be happy to discuss specs if you want this productized.

## Environment

- gbrain v0.27.0
- gstack 1.25 federation setup

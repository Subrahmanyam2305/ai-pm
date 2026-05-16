---
title: Compress experiment and contradiction summaries in intelligence markdown
type: issue
slug: issue-313
createdAt: '2026-04-22T04:02:05Z'
number: 313
state: closed
labels: []
author: 0xSparta
assignees: []
comments: 1
created_at: '2026-04-22T04:02:05Z'
closed_at: '2026-04-22T04:04:55Z'
url: 'https://github.com/garrytan/gbrain/issues/313'
---
# Compress experiment and contradiction summaries in intelligence markdown

**State**: closed | **Labels**: none
**Author**: 0xSparta | **Comments**: 1

## What to build

Rework intelligence markdown so experiments, contradictions, and blind spots are summarized for operator readability while the full detailed queues remain in sidecar machine-readable outputs.

This slice should keep the main document focused on what matters now by surfacing counts, top themes, highest-priority experiment items, and the most consequential contradictions instead of rendering oversized backlog detail inline.

## Acceptance criteria

- [ ] The experiment backlog section in `latest.md` is summarized rather than rendered as a large queue dump
- [ ] Contradictions and blind spots are surfaced in a compact, prioritized form
- [ ] The markdown read path highlights top counts, themes, and highest-priority items without losing the full registry-backed detail in sidecars
- [ ] Existing registry state and detailed experiment/diagnostic outputs remain intact

## Blocked by

- Blocked by #310


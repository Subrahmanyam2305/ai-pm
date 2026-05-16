---
title: 'Feature request: Org-mode (.org) ingestion and sync support'
type: issue
slug: issue-11
createdAt: '2026-04-09T17:52:36Z'
number: 11
state: open
labels: []
author: guibor
assignees: []
comments: 1
created_at: '2026-04-09T17:52:36Z'
url: 'https://github.com/garrytan/gbrain/issues/11'
---
# Feature request: Org-mode (.org) ingestion and sync support

**State**: open | **Labels**: none
**Author**: guibor | **Comments**: 1

Hi, thanks for building gbrain.

Request: support Org-mode (`.org`) files as an additional source format for `import` and `sync`.

This seems like a strong fit for the project because there is a meaningful overlap between:
- people using Org-mode
- people maintaining large personal knowledge bases, research archives, and long-lived text repositories

gbrain’s model of "repo as source of truth, indexed retrieval layer on top" maps naturally to Org repositories as well as Markdown repositories. Even an import/sync-only first pass would already unlock a substantial set of existing knowledge bases.

A minimal scope could be:
- `gbrain import` accepts `.org` files
- `gbrain sync` tracks add/modify/delete for `.org`
- basic Org metadata maps into the existing page model, for example:
  - `#+title:` -> title
  - `#+filetags:` -> tags
  - body -> compiled truth/content
  - optionally a conventional heading like `Timeline` -> timeline

This would not need to imply full Org semantics or perfect round-tripping. Import support alone would already be useful.

Using an existing Org parser would likely be preferable to custom parsing logic.

If this direction fits the project, a PR from a fork can be opened immediately with an import/sync-only first pass.


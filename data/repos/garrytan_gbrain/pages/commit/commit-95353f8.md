---
title: >-
  Add Section 16: Deterministic Collectors — Code for Data, LLMs for Judgment
  (#12)
type: commit
slug: commit-95353f8
createdAt: '2026-04-09T21:28:47Z'
sha: 95353f87905b7590c02bbefbc8d3dc66dd61b7df
short_sha: 95353f8
author: garrytan
date: '2026-04-09T21:28:47Z'
message: >-
  Add Section 16: Deterministic Collectors — Code for Data, LLMs for Judgment
  (#12)


  Pattern for when LLMs keep failing at mechanical tasks despite prompt fixes.

  Real example: email Gmail links dropped 5x, fixed by moving URL generation to

  a deterministic Node.js collector script that feeds pre-formatted data to the
  LLM.


  Architecture: deterministic pipeline → structured data → LLM analysis layer.

  Same pattern as x-collector (Twitter data) — generalized to email, calendar,

  Slack, GitHub, and any recurring data pull.


  Co-authored-by: root <root@localhost>
url: >-
  https://github.com/garrytan/gbrain/commit/95353f87905b7590c02bbefbc8d3dc66dd61b7df
---
# Add Section 16: Deterministic Collectors — Code for Data, LLMs for Judgment (#12)

**Author**: Garry Tan
**Date**: 2026-04-09T21:28:47Z
**SHA**: 95353f87905b7590c02bbefbc8d3dc66dd61b7df


Pattern for when LLMs keep failing at mechanical tasks despite prompt fixes.
Real example: email Gmail links dropped 5x, fixed by moving URL generation to
a deterministic Node.js collector script that feeds pre-formatted data to the LLM.

Architecture: deterministic pipeline → structured data → LLM analysis layer.
Same pattern as x-collector (Twitter data) — generalized to email, calendar,
Slack, GitHub, and any recurring data pull.

Co-authored-by: root <root@localhost>

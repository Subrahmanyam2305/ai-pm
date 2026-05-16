---
title: 'fix: batch upsertChunks into single statement to prevent deadlocks'
type: commit
tags:
  - commit
---
# fix: batch upsertChunks into single statement to prevent deadlocks

**Author**: Garry Tan
**Date**: 2026-04-10T18:28:53Z
**SHA**: 1e9f9e0d16dff9c43ff280a09ca5ed3c28c48ac4


The per-chunk UPSERT loop caused deadlocks under parallel workers because
each INSERT ON CONFLICT acquired row-level locks sequentially. Multiple
workers upserting different pages could deadlock on the shared unique index.

Fix: batch all chunks into a single multi-row INSERT ON CONFLICT statement.
One round-trip, one lock acquisition. COALESCE preserves existing embeddings
when the new value is NULL.

Fixes CI failure: "E2E: Parallel Import > parallel import with --workers 4"

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

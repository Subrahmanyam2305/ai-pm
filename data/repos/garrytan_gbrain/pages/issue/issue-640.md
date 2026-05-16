---
title: 'bug: Voyage 4 Large 2048d schema init fails on HNSW index cap'
type: issue
slug: issue-640
createdAt: '2026-05-05T10:11:20Z'
number: 640
state: closed
labels: []
author: 100yenadmin
assignees: []
comments: 1
created_at: '2026-05-05T10:11:20Z'
closed_at: '2026-05-12T19:58:31Z'
url: 'https://github.com/garrytan/gbrain/issues/640'
---
# bug: Voyage 4 Large 2048d schema init fails on HNSW index cap

**State**: closed | **Labels**: none
**Author**: 100yenadmin | **Comments**: 1

## Summary

Voyage 4 Large can return 2048-dimensional embeddings, but a fresh GBrain schema with `vector(2048)` currently tries to create the HNSW index on `content_chunks.embedding`. pgvector rejects HNSW vector indexes above 2000 dimensions, so initialization/migration can fail even though storing `vector(2048)` and using exact vector scans is valid.

## Repro

Configure GBrain for Voyage 4 Large with 2048 dimensions, then initialize or run schema setup. The HNSW index creation fails with:

```text
column cannot have more than 2000 dimensions for hnsw index
```

I hit this during local validation while installing/running the fork against a Voyage 4 Large 2048d brain.

## Expected

- Allow `vector(2048)` storage for Voyage 4 Large.
- Skip only the unsupported HNSW chunk embedding index when dimensions are above pgvector's 2000-dimensional HNSW cap.
- Keep exact vector scans available.
- Keep HNSW for supported dimensions like 1024 and 1536.
- Pass Voyage's `output_dimension` option through the OpenAI-compatible embedding path so the returned vector size matches the configured schema size.

## Acceptance Criteria

- PGLite/Postgres schema templating keeps `vector(2048)` but omits the HNSW embedding index for dims > 2000.
- Schema templating keeps HNSW for dims <= 2000.
- Voyage 4 Large is available as an embedding model option.
- Voyage OpenAI-compatible embedding calls receive `output_dimension` when a dimension is configured.
- Tests cover the 2048d no-HNSW path and the 1024d HNSW path.


---
title: Expose --vector-weight or --vector-only flag for ranking strategy control
type: issue
slug: issue-791
createdAt: '2026-05-09T23:08:58Z'
number: 791
state: open
labels: []
author: gabchess
assignees: []
comments: 0
created_at: '2026-05-09T23:08:58Z'
url: 'https://github.com/garrytan/gbrain/issues/791'
---
# Expose --vector-weight or --vector-only flag for ranking strategy control

**State**: open | **Labels**: none
**Author**: gabchess | **Comments**: 0

## Version
gbrain v0.22.6.1

## Symptom
Queries against a corpus with a healthy HNSW index and populated embeddings still route through tsvector GIN keyword search by default. P95 query latency observed at approximately 9000ms, versus an estimated 2800ms with pure vector similarity search.

## Reproduction
Run a query phrase that benefits from semantic similarity against an embedded corpus (e.g., a phrase with synonym variation). Compare timing:
- Current: gbrain query "phrase with synonym" (routes via GIN tsvector + RRF)
- Desired: gbrain query --vector-only "phrase with synonym" (HNSW only)

## Diagnostic evidence
- `gbrain doctor --json` reports: HNSW index healthy, embeddings 100% populated
- `EXPLAIN ANALYZE` on the current query path shows GIN scan instead of HNSW probe
- This is a valid use case when semantic relevance is preferred over keyword matching

## Proposed fix
Expose one of:
- `--vector-weight N` (0-100) to control the balance between vector and keyword scoring in Reciprocal Rank Fusion (RRF)
- `--vector-only` flag to bypass tsvector and use HNSW similarity exclusively
- Configuration option in `~/.gbrain/config.json` to set the default ranking strategy

## Impact
This would allow users to optimize for latency-sensitive workloads where vector similarity is the primary ranking signal. It enables production deployments with different ranking needs without workarounds.

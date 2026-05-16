---
title: >-
  v0.34.4.0 fix(embed): cursor-paginated --stale hardening wave
  (D2/D3/D4/D6/D7/D8 + regression test) (#991)
type: commit
slug: commit-24881f6
createdAt: '2026-05-15T04:22:10Z'
sha: 24881f60fc02b9e9e4948da6143fe9721e7657e9
short_sha: 24881f6
author: garrytan
date: '2026-05-15T04:22:10Z'
message: >-
  v0.34.4.0 fix(embed): cursor-paginated --stale hardening wave
  (D2/D3/D4/D6/D7/D8 + regression test) (#991)


  * perf(embed): cursor-paginated stale loading + rate-limit backoff + partial
  index


  Three fixes for embed --stale on large brains (300K+ chunks):


  ## 1. Cursor-paginated listStaleChunks (embed timeout fix)


  The previous implementation pulled ALL stale rows (up to 100K) in one

  query. On a 373K-row content_chunks table with 48K stale rows, this

  query took >2 min and hit Supabase's 2-min statement_timeout, causing

  embed --stale to silently fail with zero progress.


  Fix: keyset pagination on (page_id, chunk_index) with a default batch

  size of 2000 rows. Each query finishes in <1s. The embedAllStale loop

  pages through batches, embeds each batch, then advances the cursor.


  ## 2. Rate-limit-aware retry (429 backoff)


  The OpenAI SDK's built-in retry has a ~4s max backoff window, which is

  too short for TPM (tokens-per-minute) limits on large pages (~90K

  tokens). The embed loop would fail after 3 SDK retries and skip the

  page entirely.


  Fix: embedBatchWithBackoff wrapper parses the retry delay from the

  429 error message (e.g. 'try again in 248ms') and sleeps for that

  duration + 500ms padding. Up to 5 retries with parsed delays (60s

  fallback when unparseable).


  ## 3. Migration v58: partial index for NULL embeddings


  `CREATE INDEX idx_chunks_embedding_null ON content_chunks (page_id,

  chunk_index) WHERE embedding IS NULL` — makes countStaleChunks() and

  the paginated listStaleChunks() instant instead of full-table-scanning

  373K rows.


  ## Testing


  Verified on a 99K-page / 373K-chunk brain with 48K stale chunks.

  Before: embed --stale hung for 2+ min then timed out (0 progress).

  After: loads 2K rows in <1s, embeds concurrently, pages through all

  stale chunks without timeout.


  * fix(embed): wave of hardening + tests on cursor-paginated --stale path


  Lands the 9 decisions + regression test set from /plan-eng-review on PR #991's

  embed-perf cherry-pick. Implements the codex outside-voice findings folded in

  during plan review.


  Architecture / correctness:

  - D2 jitter on the parsed retry-after delay (±30%) so 20 concurrent workers
    don't relock on the next 429 wave (thundering herd fix).
  - D3 + D3a + D8 wall-clock budget (GBRAIN_EMBED_TIME_BUDGET_MS, default 30
    min) threaded as an AbortSignal into THREE places: the retry sleep
    (abortableSleep), the per-key worker claim loop, and the gateway embed
    call itself (so a worker mid-fetch on a ~30s OpenAI HTTP timeout cancels
    within seconds instead of waiting it out).
  - D4 structured 429 detection that unwraps the gateway's AITransientError
    wrap via cause chain (depth-limited to 5). Naive `e.status === 429` was
    silently false against normalized errors; message-match stays as
    fallback. detect429FromCause exported as @internal helper.
  - D4a `maxRetries: 0` passthrough through embedBatch → gateway →
    embedMany so the AI SDK's default 2-retry stack doesn't multiply this
    wrapper's 5 attempts (was up to 15 total cycles per call).
  - D6 migration v59 (embed_stale_partial_index) rewritten to use
    CREATE INDEX CONCURRENTLY + handler-based engine-branching (mirrors v14
    invalid-remnant pattern). Plain CREATE INDEX would have taken ShareLock
    on the 373K-row content_chunks table for the duration of the build.
  - D7 sourceId threaded through countStaleChunks + listStaleChunks +
    embedAllStale. `gbrain embed --stale --source X` was silently dropping
    the flag pre-fix and counting/embedding across every source. Both
    Postgres and PGLite engines updated.

  Tests added:

  - D5 8 unit cases for embedBatchWithBackoff in test/embed.serial.test.ts:
    ms / s retry-after parse, fallback, non-rate-limit rethrow, jitter
    variance, budget abort during sleep+fetch, normalized-error cause
    unwrap, maxRetries:0 passthrough verification.
  - D5a fixed every pre-existing stale-row mock to include source_id +
    page_id (required on StaleChunkRow as of v0.33.3 cursor pagination —
    TypeScript's structural typing was hiding these).
  - D7 unit cases asserting CLI `--source X` parses + threads sourceId.

  - Gap scan: end-to-end wall-clock budget firing in the outer pagination
    loop via runEmbedCore.
  - D6 migration v59 test cases in test/migrate.test.ts: source-shape
    assertion (CONCURRENTLY + invalid-remnant DROP-before-CREATE ordering),
    PGLite handler-branch idempotency, partial-index materialization.
  - REGRESSION: new test/e2e/embed-stale-pagination.test.ts covering
    static (every chunk visited exactly once), failed-page (cursor advances
    past failures, next run picks up), page-split-across-batches,
    source-scoped scan, duplicate-slug-across-sources.
  - PGLite parity cases for cursor pagination, page split, source filter
    in test/pglite-engine.test.ts (pins tuple-compare against WASM build).

  Gate:

  - bun run test: 6305 pass / 0 fail / 0 skip across all 8 shards + serial.

  - DATABASE_URL=... bun run test:e2e: 90 files, 603 tests, 0 failures.


  Plan: ~/.claude/plans/system-instruction-you-are-working-iterative-torvalds.md


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  * chore: bump version and changelog (v0.34.3.0)


  Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>


  ---------


  Co-authored-by: garrytan-agents <garrytan-agents@users.noreply.github.com>

  Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/24881f60fc02b9e9e4948da6143fe9721e7657e9
---
# v0.34.4.0 fix(embed): cursor-paginated --stale hardening wave (D2/D3/D4/D6/D7/D8 + regression test) (#991)

**Author**: Garry Tan
**Date**: 2026-05-15T04:22:10Z
**SHA**: 24881f60fc02b9e9e4948da6143fe9721e7657e9


* perf(embed): cursor-paginated stale loading + rate-limit backoff + partial index

Three fixes for embed --stale on large brains (300K+ chunks):

## 1. Cursor-paginated listStaleChunks (embed timeout fix)

The previous implementation pulled ALL stale rows (up to 100K) in one
query. On a 373K-row content_chunks table with 48K stale rows, this
query took >2 min and hit Supabase's 2-min statement_timeout, causing
embed --stale to silently fail with zero progress.

Fix: keyset pagination on (page_id, chunk_index) with a default batch
size of 2000 rows. Each query finishes in <1s. The embedAllStale loop
pages through batches, embeds each batch, then advances the cursor.

## 2. Rate-limit-aware retry (429 backoff)

The OpenAI SDK's built-in retry has a ~4s max backoff window, which is
too short for TPM (tokens-per-minute) limits on large pages (~90K
tokens). The embed loop would fail after 3 SDK retries and skip the
page entirely.

Fix: embedBatchWithBackoff wrapper parses the retry delay from the
429 error message (e.g. 'try again in 248ms') and sleeps for that
duration + 500ms padding. Up to 5 retries with parsed delays (60s
fallback when unparseable).

## 3. Migration v58: partial index for NULL embeddings

`CREATE INDEX idx_chunks_embedding_null ON content_chunks (page_id,
chunk_index) WHERE embedding IS NULL` — makes countStaleChunks() and
the paginated listStaleChunks() instant instead of full-table-scanning
373K rows.

## Testing

Verified on a 99K-page / 373K-chunk brain with 48K stale chunks.
Before: embed --stale hung for 2+ min then timed out (0 progress).
After: loads 2K rows in <1s, embeds concurrently, pages through all
stale chunks without timeout.

* fix(embed): wave of hardening + tests on cursor-paginated --stale path

Lands the 9 decisions + regression test set from /plan-eng-review on PR #991's
embed-perf cherry-pick. Implements the codex outside-voice findings folded in
during plan review.

Architecture / correctness:
- D2 jitter on the parsed retry-after delay (±30%) so 20 concurrent workers
  don't relock on the next 429 wave (thundering herd fix).
- D3 + D3a + D8 wall-clock budget (GBRAIN_EMBED_TIME_BUDGET_MS, default 30
  min) threaded as an AbortSignal into THREE places: the retry sleep
  (abortableSleep), the per-key worker claim loop, and the gateway embed
  call itself (so a worker mid-fetch on a ~30s OpenAI HTTP timeout cancels
  within seconds instead of waiting it out).
- D4 structured 429 detection that unwraps the gateway's AITransientError
  wrap via cause chain (depth-limited to 5). Naive `e.status === 429` was
  silently false against normalized errors; message-match stays as
  fallback. detect429FromCause exported as @internal helper.
- D4a `maxRetries: 0` passthrough through embedBatch → gateway →
  embedMany so the AI SDK's default 2-retry stack doesn't multiply this
  wrapper's 5 attempts (was up to 15 total cycles per call).
- D6 migration v59 (embed_stale_partial_index) rewritten to use
  CREATE INDEX CONCURRENTLY + handler-based engine-branching (mirrors v14
  invalid-remnant pattern). Plain CREATE INDEX would have taken ShareLock
  on the 373K-row content_chunks table for the duration of the build.
- D7 sourceId threaded through countStaleChunks + listStaleChunks +
  embedAllStale. `gbrain embed --stale --source X` was silently dropping
  the flag pre-fix and counting/embedding across every source. Both
  Postgres and PGLite engines updated.

Tests added:
- D5 8 unit cases for embedBatchWithBackoff in test/embed.serial.test.ts:
  ms / s retry-after parse, fallback, non-rate-limit rethrow, jitter
  variance, budget abort during sleep+fetch, normalized-error cause
  unwrap, maxRetries:0 passthrough verification.
- D5a fixed every pre-existing stale-row mock to include source_id +
  page_id (required on StaleChunkRow as of v0.33.3 cursor pagination —
  TypeScript's structural typing was hiding these).
- D7 unit cases asserting CLI `--source X` parses + threads sourceId.
- Gap scan: end-to-end wall-clock budget firing in the outer pagination
  loop via runEmbedCore.
- D6 migration v59 test cases in test/migrate.test.ts: source-shape
  assertion (CONCURRENTLY + invalid-remnant DROP-before-CREATE ordering),
  PGLite handler-branch idempotency, partial-index materialization.
- REGRESSION: new test/e2e/embed-stale-pagination.test.ts covering
  static (every chunk visited exactly once), failed-page (cursor advances
  past failures, next run picks up), page-split-across-batches,
  source-scoped scan, duplicate-slug-across-sources.
- PGLite parity cases for cursor pagination, page split, source filter
  in test/pglite-engine.test.ts (pins tuple-compare against WASM build).

Gate:
- bun run test: 6305 pass / 0 fail / 0 skip across all 8 shards + serial.
- DATABASE_URL=... bun run test:e2e: 90 files, 603 tests, 0 failures.

Plan: ~/.claude/plans/system-instruction-you-are-working-iterative-torvalds.md

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* chore: bump version and changelog (v0.34.3.0)

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

---------

Co-authored-by: garrytan-agents <garrytan-agents@users.noreply.github.com>
Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

---
title: 'v0.22.8 perf: doctor integrity batch-load + multi-source correctness (#393)'
type: commit
slug: commit-8468ba2
createdAt: '2026-04-29T02:53:31Z'
sha: 8468ba25a9cd5f3cdd4d97b095e7373c29e74dfd
short_sha: 8468ba2
author: garrytan
date: '2026-04-29T02:53:31Z'
message: |-
  v0.22.8 perf: doctor integrity batch-load + multi-source correctness (#393)

  * perf: batch-load integrity scan — 500 round-trips → 1 SQL query

  doctor's integrity_sample check called getPage() sequentially for 500
  pages through PgBouncer transaction-mode pooling. Each call required a
  full connection acquire/release cycle, causing doctor to timeout (~90s+)
  on production deployments.

  Replace with a single SQL query that fetches slug, compiled_truth, and
  frontmatter for all candidate pages at once. Falls back to the
  sequential path for PGLite or when no DB connection is available.

  Before: doctor timeout (killed at 60s)
  After:  doctor completes in ~6s (full run including all other checks)

  143 existing minions tests pass unchanged.

  * fix: skillpack acquireLock negative-age on Linux sub-ms fs timestamps

  On Linux ext4, statSync().mtimeMs has sub-ms precision while Date.now() is
  integer ms. A just-written lockfile can report an mtime ~0.3ms ahead of
  Date.now(), making age negative. The acquireLock check `age >= staleMs`
  then evaluated false on staleMs:0, falling through the forceUnlock branch
  and throwing "Another skillpack install appears to be running" instead of
  unlocking. macOS rounds to integer ms so this only surfaced on Linux CI.

  Clamp age to zero and add a utimesSync-based regression test that pushes
  the lock mtime 10ms into the future to deterministically reproduce the
  negative-age case on any platform.

  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

  * fix: scanIntegrity batch path scopes by unique slug + Postgres-only gate

  Codex review caught that the batch SQL scanned raw (source_id, slug) rows
  while sequential's getAllSlugs() returned a Set<string>. On multi-source
  brains (UNIQUE(source_id, slug) since v0.18.0), the batch path overcounted
  hits and exhausted the LIMIT before covering N distinct pages.

  Three changes:

    - SELECT DISTINCT ON (slug) ... ORDER BY slug mirrors Set<string>
      semantics; multi-source brains now get exact unique-slug counts.

    - engine.kind === 'postgres' gate at the call site so PGLite never
      enters the batch branch (catch{} fallback was firing on every PGLite
      doctor run, polluting the GBRAIN_DEBUG log signal).

    - Replace bare catch{} with debug-gated console.error so real Postgres
      errors (deadlock, connection drop, SQL bug) are diagnosable instead
      of silently swallowed.

  Plus inline comments explaining the WHY for DISTINCT ON, the engine.kind
  gate, the GBRAIN_DEBUG fallback, and the validate filter divergence
  (boolean is the documented contract; stringly-typed handled at lint).

  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

  * test: scanIntegrity batch parity (dedup, hits, validate, topPages)

  Real-Postgres E2E tests asserting the batch fast path returns identical
  results to the sequential path on the four cases that matter:

    - dedup: multi-source duplicate slugs scan once (regression guard for
      the codex catch). Raw SQL fixture seeds the alt-source row since
      engine.putPage doesn't take a source_id.
    - hits: bareHits and externalHits arrays match between paths.
    - validate: validate:false (boolean) page is skipped on both paths.
    - topPages: ordering matches.

  Skip when DATABASE_URL is not set (matches existing test/e2e/ pattern).
  Per-test TRUNCATE keeps fixture state isolated.

  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

  * chore: bump version, changelog, and CLAUDE.md (v0.22.7)

  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

  * chore: regenerate llms-full.txt for v0.22.7 CLAUDE.md updates

  CLAUDE.md gained the integrity.ts inventory entry and the new
  test/e2e/integrity-batch.test.ts test file in commit edd4329.
  The committed llms-full.txt bundle inlines CLAUDE.md content,
  so it needs to be regenerated to match.

  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

  * chore: bump v0.22.7 → v0.22.8

  Same content as v0.22.7 (doctor integrity batch-load + multi-source
  correctness + skillpack Linux fs-timestamp fix), retitled to v0.22.8 to
  slot above master's pending v0.22.7 if/when that releases first.

  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

  ---------

  Co-authored-by: root <root@localhost>
  Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/8468ba25a9cd5f3cdd4d97b095e7373c29e74dfd
---
# v0.22.8 perf: doctor integrity batch-load + multi-source correctness (#393)

**Author**: Garry Tan
**Date**: 2026-04-29T02:53:31Z
**SHA**: 8468ba25a9cd5f3cdd4d97b095e7373c29e74dfd


* perf: batch-load integrity scan — 500 round-trips → 1 SQL query

doctor's integrity_sample check called getPage() sequentially for 500
pages through PgBouncer transaction-mode pooling. Each call required a
full connection acquire/release cycle, causing doctor to timeout (~90s+)
on production deployments.

Replace with a single SQL query that fetches slug, compiled_truth, and
frontmatter for all candidate pages at once. Falls back to the
sequential path for PGLite or when no DB connection is available.

Before: doctor timeout (killed at 60s)
After:  doctor completes in ~6s (full run including all other checks)

143 existing minions tests pass unchanged.

* fix: skillpack acquireLock negative-age on Linux sub-ms fs timestamps

On Linux ext4, statSync().mtimeMs has sub-ms precision while Date.now() is
integer ms. A just-written lockfile can report an mtime ~0.3ms ahead of
Date.now(), making age negative. The acquireLock check `age >= staleMs`
then evaluated false on staleMs:0, falling through the forceUnlock branch
and throwing "Another skillpack install appears to be running" instead of
unlocking. macOS rounds to integer ms so this only surfaced on Linux CI.

Clamp age to zero and add a utimesSync-based regression test that pushes
the lock mtime 10ms into the future to deterministically reproduce the
negative-age case on any platform.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* fix: scanIntegrity batch path scopes by unique slug + Postgres-only gate

Codex review caught that the batch SQL scanned raw (source_id, slug) rows
while sequential's getAllSlugs() returned a Set<string>. On multi-source
brains (UNIQUE(source_id, slug) since v0.18.0), the batch path overcounted
hits and exhausted the LIMIT before covering N distinct pages.

Three changes:

  - SELECT DISTINCT ON (slug) ... ORDER BY slug mirrors Set<string>
    semantics; multi-source brains now get exact unique-slug counts.

  - engine.kind === 'postgres' gate at the call site so PGLite never
    enters the batch branch (catch{} fallback was firing on every PGLite
    doctor run, polluting the GBRAIN_DEBUG log signal).

  - Replace bare catch{} with debug-gated console.error so real Postgres
    errors (deadlock, connection drop, SQL bug) are diagnosable instead
    of silently swallowed.

Plus inline comments explaining the WHY for DISTINCT ON, the engine.kind
gate, the GBRAIN_DEBUG fallback, and the validate filter divergence
(boolean is the documented contract; stringly-typed handled at lint).

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* test: scanIntegrity batch parity (dedup, hits, validate, topPages)

Real-Postgres E2E tests asserting the batch fast path returns identical
results to the sequential path on the four cases that matter:

  - dedup: multi-source duplicate slugs scan once (regression guard for
    the codex catch). Raw SQL fixture seeds the alt-source row since
    engine.putPage doesn't take a source_id.
  - hits: bareHits and externalHits arrays match between paths.
  - validate: validate:false (boolean) page is skipped on both paths.
  - topPages: ordering matches.

Skip when DATABASE_URL is not set (matches existing test/e2e/ pattern).
Per-test TRUNCATE keeps fixture state isolated.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* chore: bump version, changelog, and CLAUDE.md (v0.22.7)

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* chore: regenerate llms-full.txt for v0.22.7 CLAUDE.md updates

CLAUDE.md gained the integrity.ts inventory entry and the new
test/e2e/integrity-batch.test.ts test file in commit edd4329.
The committed llms-full.txt bundle inlines CLAUDE.md content,
so it needs to be regenerated to match.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* chore: bump v0.22.7 → v0.22.8

Same content as v0.22.7 (doctor integrity batch-load + multi-source
correctness + skillpack Linux fs-timestamp fix), retitled to v0.22.8 to
slot above master's pending v0.22.7 if/when that releases first.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

---------

Co-authored-by: root <root@localhost>
Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

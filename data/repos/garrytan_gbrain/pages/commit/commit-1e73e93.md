---
title: >-
  v0.22.12 feat: structured error code summary for sync --skip-failed (closes
  #500) (#518)
type: commit
slug: commit-1e73e93
createdAt: '2026-04-30T05:34:04Z'
sha: 1e73e933448014351f0561077e93ac7eed99cb84
short_sha: 1e73e93
author: garrytan
date: '2026-04-30T05:34:04Z'
message: >-
  v0.22.12 feat: structured error code summary for sync --skip-failed (closes
  #500) (#518)


  * feat: structured error code summary for sync --skip-failed (#500)


  When sync encounters per-file failures, the blocked/skip-failed messages

  now include a breakdown by error code (SLUG_MISMATCH, YAML_PARSE, etc.)

  instead of just a raw count. This makes it immediately obvious *why*

  files failed without requiring manual investigation.


  Changes:

  - Add classifyErrorCode() — maps error messages to ParseValidationCode

  - Add summarizeFailuresByCode() — groups failures into sorted code summary

  - SyncFailure now carries a 'code' field (backfilled on acknowledge)

  - acknowledgeSyncFailures() returns AcknowledgeResult {count, summary}

  - sync blocked + skip-failed messages show code breakdown

  - doctor sync_failures check shows code breakdown for both unacked and
  historical

  - 12 new tests for classifyErrorCode, summarizeFailuresByCode, and structured
  returns


  Before:
    Sync blocked: 2688 file(s) failed to parse.

  After:
    Sync blocked: 2688 file(s) failed to parse:
      SLUG_MISMATCH: 2685
      YAML_DUPLICATE_KEY: 3

  Closes #500


  * test(sync): broaden classifier regexes and pin coverage with 6 new unit
  tests


  Eng review of PR #501 found two ship-blocking gaps in the classifier:


  1. Four real production error sites in src/core/import-file.ts emit strings
     that bucketed to UNKNOWN — exactly the silent-systemic-failure pattern
     that motivated #500 in the first place. Add two regex lines:
       FILE_TOO_LARGE       — covers import-file.ts:199, 352, 401
       SYMLINK_NOT_ALLOWED  — covers import-file.ts:347

  2. Three existing classifier regexes (MISSING_OPEN, MISSING_CLOSE,
     EMPTY_FRONTMATTER) only matched the literal code-name prefix. The actual
     message strings emitted by markdown.ts:159-244 (e.g. "Frontmatter must
     start with --- on the first non-empty line") wouldn't match. Broaden
     each to match production message text. NESTED_QUOTES already worked.

  Add 6 unit tests pinning the contract between markdown.ts/import-file.ts

  strings and the classifier regex set. If anyone reworks a validator

  message, both sides have to move together — the test fails loudly otherwise.


  Test count: 22 → 28 in test/sync-failures.test.ts, all green.


  * test(e2e): add failure-loop E2E for sync --skip-failed (issue #500
  ship-blocker)


  The full code path (record → classify → block → skip → doctor render →

  second cycle) had only mocked-JSONL unit coverage. For a hotfix that

  changes user-visible CLI output and the doctor surface, that's thin.


  One comprehensive E2E test covers the loop:
    1. First sync of clean repo — succeeds, bookmark advances
    2. Add file with bad slug — sync returns 'blocked_by_failures',
       bookmark stays put, JSONL has 1 unacked entry coded SLUG_MISMATCH
    3. --skip-failed — bookmark advances past the bad commit, entry
       transitions to acknowledged, AcknowledgeResult.summary aggregates
    4. Second broken file (different path, same code) — sync blocks again,
       1 acked + 1 unacked, dedup honors path identity
    5. --skip-failed again — both acked, summary correctly counts 2

  Hermetic on a developer machine: saves ~/.gbrain/sync-failures.jsonl

  before the test, restores it after. Doctor rendering verified by calling

  the same primitives doctor.ts uses (loadSyncFailures +
  summarizeFailuresByCode)

  rather than runDoctor() — runDoctor is a CLI entrypoint with stdout/exit

  side effects that truncate the test mid-flow.


  E2E count: 13 → 14 in test/e2e/sync.test.ts. All 14 pass under real

  Postgres + pgvector (gbrain-test-pg/pgvector:pg16).


  * v0.22.12: structured error code summary for sync --skip-failed


  Closes issue #500. PR #501 by @wintermute is the foundation (cherry-picked

  as c356ea4 — classifier, doctor breakdown, AcknowledgeResult shape, 12 unit

  tests). This release adds:


  - Classifier coverage for FILE_TOO_LARGE + SYMLINK_NOT_ALLOWED (the four
    size/symlink rejection sites in import-file.ts that bucketed to UNKNOWN).
  - Three regex breadths (MISSING_OPEN, MISSING_CLOSE, EMPTY_FRONTMATTER)
    matching actual markdown.ts validator messages, not just the literal
    code-name prefix.
  - 6 new unit tests pinning literal production strings.

  - 1 comprehensive E2E test exercising the full failure loop.


  Total v0.22.12 diff: ~340 lines on top of PR #501. Backward-compatible —

  pre-v0.22.12 JSONL entries get classified at acknowledge time.


  * chore: regenerate llms-full.txt for v0.22.12 CLAUDE.md changes


  CI regen-drift guard caught that llms-full.txt was stale after the v0.22.12

  CLAUDE.md annotation updates (sync.ts, doctor.ts, sync-failures.test.ts,

  e2e/sync.test.ts entries). Per CLAUDE.md "Auto-derived" rule: run

  `bun run build:llms` after any release ship that touches Key Files

  annotations. The bundle reflects current docs state.


  llms.txt unchanged (curated index doesn't index those entries).

  llms-full.txt: 308192 bytes.


  test/build-llms.test.ts now passes 7/7 (was 6/7 in CI).


  ---------


  Co-authored-by: Wintermute <wintermute@garrytan.com>
url: >-
  https://github.com/garrytan/gbrain/commit/1e73e933448014351f0561077e93ac7eed99cb84
---
# v0.22.12 feat: structured error code summary for sync --skip-failed (closes #500) (#518)

**Author**: Garry Tan
**Date**: 2026-04-30T05:34:04Z
**SHA**: 1e73e933448014351f0561077e93ac7eed99cb84


* feat: structured error code summary for sync --skip-failed (#500)

When sync encounters per-file failures, the blocked/skip-failed messages
now include a breakdown by error code (SLUG_MISMATCH, YAML_PARSE, etc.)
instead of just a raw count. This makes it immediately obvious *why*
files failed without requiring manual investigation.

Changes:
- Add classifyErrorCode() — maps error messages to ParseValidationCode
- Add summarizeFailuresByCode() — groups failures into sorted code summary
- SyncFailure now carries a 'code' field (backfilled on acknowledge)
- acknowledgeSyncFailures() returns AcknowledgeResult {count, summary}
- sync blocked + skip-failed messages show code breakdown
- doctor sync_failures check shows code breakdown for both unacked and historical
- 12 new tests for classifyErrorCode, summarizeFailuresByCode, and structured returns

Before:
  Sync blocked: 2688 file(s) failed to parse.

After:
  Sync blocked: 2688 file(s) failed to parse:
    SLUG_MISMATCH: 2685
    YAML_DUPLICATE_KEY: 3

Closes #500

* test(sync): broaden classifier regexes and pin coverage with 6 new unit tests

Eng review of PR #501 found two ship-blocking gaps in the classifier:

1. Four real production error sites in src/core/import-file.ts emit strings
   that bucketed to UNKNOWN — exactly the silent-systemic-failure pattern
   that motivated #500 in the first place. Add two regex lines:
     FILE_TOO_LARGE       — covers import-file.ts:199, 352, 401
     SYMLINK_NOT_ALLOWED  — covers import-file.ts:347

2. Three existing classifier regexes (MISSING_OPEN, MISSING_CLOSE,
   EMPTY_FRONTMATTER) only matched the literal code-name prefix. The actual
   message strings emitted by markdown.ts:159-244 (e.g. "Frontmatter must
   start with --- on the first non-empty line") wouldn't match. Broaden
   each to match production message text. NESTED_QUOTES already worked.

Add 6 unit tests pinning the contract between markdown.ts/import-file.ts
strings and the classifier regex set. If anyone reworks a validator
message, both sides have to move together — the test fails loudly otherwise.

Test count: 22 → 28 in test/sync-failures.test.ts, all green.

* test(e2e): add failure-loop E2E for sync --skip-failed (issue #500 ship-blocker)

The full code path (record → classify → block → skip → doctor render →
second cycle) had only mocked-JSONL unit coverage. For a hotfix that
changes user-visible CLI output and the doctor surface, that's thin.

One comprehensive E2E test covers the loop:
  1. First sync of clean repo — succeeds, bookmark advances
  2. Add file with bad slug — sync returns 'blocked_by_failures',
     bookmark stays put, JSONL has 1 unacked entry coded SLUG_MISMATCH
  3. --skip-failed — bookmark advances past the bad commit, entry
     transitions to acknowledged, AcknowledgeResult.summary aggregates
  4. Second broken file (different path, same code) — sync blocks again,
     1 acked + 1 unacked, dedup honors path identity
  5. --skip-failed again — both acked, summary correctly counts 2

Hermetic on a developer machine: saves ~/.gbrain/sync-failures.jsonl
before the test, restores it after. Doctor rendering verified by calling
the same primitives doctor.ts uses (loadSyncFailures + summarizeFailuresByCode)
rather than runDoctor() — runDoctor is a CLI entrypoint with stdout/exit
side effects that truncate the test mid-flow.

E2E count: 13 → 14 in test/e2e/sync.test.ts. All 14 pass under real
Postgres + pgvector (gbrain-test-pg/pgvector:pg16).

* v0.22.12: structured error code summary for sync --skip-failed

Closes issue #500. PR #501 by @wintermute is the foundation (cherry-picked
as c356ea4 — classifier, doctor breakdown, AcknowledgeResult shape, 12 unit
tests). This release adds:

- Classifier coverage for FILE_TOO_LARGE + SYMLINK_NOT_ALLOWED (the four
  size/symlink rejection sites in import-file.ts that bucketed to UNKNOWN).
- Three regex breadths (MISSING_OPEN, MISSING_CLOSE, EMPTY_FRONTMATTER)
  matching actual markdown.ts validator messages, not just the literal
  code-name prefix.
- 6 new unit tests pinning literal production strings.
- 1 comprehensive E2E test exercising the full failure loop.

Total v0.22.12 diff: ~340 lines on top of PR #501. Backward-compatible —
pre-v0.22.12 JSONL entries get classified at acknowledge time.

* chore: regenerate llms-full.txt for v0.22.12 CLAUDE.md changes

CI regen-drift guard caught that llms-full.txt was stale after the v0.22.12
CLAUDE.md annotation updates (sync.ts, doctor.ts, sync-failures.test.ts,
e2e/sync.test.ts entries). Per CLAUDE.md "Auto-derived" rule: run
`bun run build:llms` after any release ship that touches Key Files
annotations. The bundle reflects current docs state.

llms.txt unchanged (curated index doesn't index those entries).
llms-full.txt: 308192 bytes.

test/build-llms.test.ts now passes 7/7 (was 6/7 in CI).

---------

Co-authored-by: Wintermute <wintermute@garrytan.com>

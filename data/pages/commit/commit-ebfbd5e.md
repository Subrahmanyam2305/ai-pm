---
title: >-
  feat(doctor): proximity-based DRY detection + --fix auto-repair (v0.14.1)
  (#254)
type: commit
slug: commit-ebfbd5e
createdAt: '2026-04-20T13:54:36Z'
sha: ebfbd5e6f72c7854a3b0f393dd60a230edcd6f1e
short_sha: ebfbd5e
author: garrytan
date: '2026-04-20T13:54:36Z'
message: >-
  feat(doctor): proximity-based DRY detection + --fix auto-repair (v0.14.1)
  (#254)


  * feat(doctor): proximity-based DRY detection + --fix auto-repair


  Fixes false-positive DRY violations on skills that properly delegate

  notability/filing rules to `skills/_brain-filing-rules.md`. The old

  check only accepted `conventions/quality.md` as a valid delegation

  target, leaving 9 skills flagged every run even though they delegate

  correctly.


  - CROSS_CUTTING_PATTERNS.conventions is now an array; notability gate
    accepts both `conventions/quality.md` AND `_brain-filing-rules.md`
  - New extractDelegationTargets() parses `> **Convention:**`,
    `> **Filing rule:**`, and inline backtick references
  - DRY suppression is proximity-based (K=40 lines) via DRY_PROXIMITY_LINES

  - New src/core/dry-fix.ts module with autoFixDryViolations:
    - expanders strategy map (bullet / blockquote / paragraph)
    - 5 guards: working-tree-dirty, no-git-backup, inside-code-fence,
      already-delegated, ambiguous-multi-match, block-is-callout
    - execFileSync array args (no shell-injection surface)
    - EOF newline preservation
  - `gbrain doctor --fix` and `--dry-run` flags wire in via doctor.ts

  - 31 new tests across dry-fix.test.ts (28 unit), check-resolvable.test.ts
    (13 DRY detection + extraction), doctor-fix.test.ts (3 CLI integration)

  * chore: bump version and changelog (v0.14.1)


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  * docs: update project documentation for v0.14.1


  CLAUDE.md:

  - Added src/core/dry-fix.ts entry under Key files (expanders, guards,
    execFileSync safety, EOF newline preservation).
  - Updated src/commands/doctor.ts entry to cover --fix/--dry-run flags.

  - Updated src/core/check-resolvable.ts entry to reflect array-valued
    CROSS_CUTTING_PATTERNS.conventions, extractDelegationTargets(), and
    proximity-based DRY suppression via DRY_PROXIMITY_LINES = 40.
  - Added test/dry-fix.test.ts and test/doctor-fix.test.ts to the test
    list, and annotated test/check-resolvable.test.ts with v0.14.1 cases.

  README.md:

  - ADMIN block: --fix now names what it actually fixes (DRY violations
    via conventions delegation) and documents --dry-run.

  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  ---------


  Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/ebfbd5e6f72c7854a3b0f393dd60a230edcd6f1e
---
# feat(doctor): proximity-based DRY detection + --fix auto-repair (v0.14.1) (#254)

**Author**: Garry Tan
**Date**: 2026-04-20T13:54:36Z
**SHA**: ebfbd5e6f72c7854a3b0f393dd60a230edcd6f1e


* feat(doctor): proximity-based DRY detection + --fix auto-repair

Fixes false-positive DRY violations on skills that properly delegate
notability/filing rules to `skills/_brain-filing-rules.md`. The old
check only accepted `conventions/quality.md` as a valid delegation
target, leaving 9 skills flagged every run even though they delegate
correctly.

- CROSS_CUTTING_PATTERNS.conventions is now an array; notability gate
  accepts both `conventions/quality.md` AND `_brain-filing-rules.md`
- New extractDelegationTargets() parses `> **Convention:**`,
  `> **Filing rule:**`, and inline backtick references
- DRY suppression is proximity-based (K=40 lines) via DRY_PROXIMITY_LINES
- New src/core/dry-fix.ts module with autoFixDryViolations:
  - expanders strategy map (bullet / blockquote / paragraph)
  - 5 guards: working-tree-dirty, no-git-backup, inside-code-fence,
    already-delegated, ambiguous-multi-match, block-is-callout
  - execFileSync array args (no shell-injection surface)
  - EOF newline preservation
- `gbrain doctor --fix` and `--dry-run` flags wire in via doctor.ts
- 31 new tests across dry-fix.test.ts (28 unit), check-resolvable.test.ts
  (13 DRY detection + extraction), doctor-fix.test.ts (3 CLI integration)

* chore: bump version and changelog (v0.14.1)

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* docs: update project documentation for v0.14.1

CLAUDE.md:
- Added src/core/dry-fix.ts entry under Key files (expanders, guards,
  execFileSync safety, EOF newline preservation).
- Updated src/commands/doctor.ts entry to cover --fix/--dry-run flags.
- Updated src/core/check-resolvable.ts entry to reflect array-valued
  CROSS_CUTTING_PATTERNS.conventions, extractDelegationTargets(), and
  proximity-based DRY suppression via DRY_PROXIMITY_LINES = 40.
- Added test/dry-fix.test.ts and test/doctor-fix.test.ts to the test
  list, and annotated test/check-resolvable.test.ts with v0.14.1 cases.

README.md:
- ADMIN block: --fix now names what it actually fixes (DRY violations
  via conventions delegation) and documents --dry-run.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

---------

Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

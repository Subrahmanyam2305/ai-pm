---
title: 'feat: v0.16.4 — gbrain check-resolvable CLI + skillify-check wiring (#325)'
type: commit
slug: commit-dcd13dd
createdAt: '2026-04-22T09:07:00Z'
sha: dcd13dd638964f9a73d9fe3843fd8f933b917e10
short_sha: dcd13dd
author: garrytan
date: '2026-04-22T09:07:00Z'
message: >-
  feat: v0.16.4 — gbrain check-resolvable CLI + skillify-check wiring (#325)


  * Merge origin/master into garrytan/check-resolvable-v1


  Resolves CHANGELOG.md conflict: preserved v0.16.1/v0.16.2/v0.16.3 upstream

  entries and added v0.16.4 (check-resolvable ship) above them.


  * refactor: extract findRepoRoot to src/core/repo-root.ts


  Moves findRepoRoot() from private in doctor.ts to a zero-dependency shared

  module with a parameterized startDir for test hermeticity. Doctor imports

  the shared version; no behavior change (default arg matches prior semantics).


  The new gbrain check-resolvable CLI needs findRepoRoot too; importing from

  doctor.ts would drag in DB/progress dependencies.


  * feat: gbrain check-resolvable CLI wrapper


  Standalone CLI gate over checkResolvable(). Exits 1 on any issue (warnings

  or errors) per the README:259 contract, stricter than doctor's resolver_health

  which ignores warnings. Doctor has 15 other checks to lean on; the standalone

  command has nowhere to hide.


  - Stable JSON envelope: {ok, skillsDir, report, autoFix, deferred, error,
  message}

  - --fix auto-applies DRY fixes via autoFixDryViolations before re-checking

  - --dry-run with --fix previews without writing; autoFix.fixed shows diff

  - --verbose prints the deferred-checks note (Checks 5 + 6)

  - --skills-dir PATH for hermetic test runs

  - Permissive on unknown flags, matching lint/orphans/publish convention


  Checks 5 (trigger routing eval) and 6 (brain filing) are tracked as separate

  GitHub issues and surfaced via the deferred[] field in --json output.


  Covered by 17 new test cases (flag parsing, JSON envelope shape, exit-code

  regression gates, --fix wiring, --verbose output).


  * chore: bump version and changelog (v0.16.4)


  Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>


  * chore: track check-resolvable issue-URL swap in TODOS


  Defers the filing of GitHub tracking issues for Checks 5 (trigger routing

  eval) and 6 (brain filing) plus the TBD-check-5/TBD-check-6 URL replacement

  in src/commands/check-resolvable.ts. Unblocks merging PR #325.


  * test: fix repo-root CI failure — assert parity, not path contents


  The 'default arg uses process.cwd()' test asserted the returned path

  matched /honolulu/, which is the local workspace name but not the CI

  runner's checkout path (/home/runner/work/gbrain/gbrain). The test's

  real purpose is behavioral parity: findRepoRoot() === findRepoRoot(cwd).

  Assert that directly instead of pattern-matching paths.


  ---------


  Co-authored-by: Claude Opus 4.7 <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/dcd13dd638964f9a73d9fe3843fd8f933b917e10
---
# feat: v0.16.4 — gbrain check-resolvable CLI + skillify-check wiring (#325)

**Author**: Garry Tan
**Date**: 2026-04-22T09:07:00Z
**SHA**: dcd13dd638964f9a73d9fe3843fd8f933b917e10


* Merge origin/master into garrytan/check-resolvable-v1

Resolves CHANGELOG.md conflict: preserved v0.16.1/v0.16.2/v0.16.3 upstream
entries and added v0.16.4 (check-resolvable ship) above them.

* refactor: extract findRepoRoot to src/core/repo-root.ts

Moves findRepoRoot() from private in doctor.ts to a zero-dependency shared
module with a parameterized startDir for test hermeticity. Doctor imports
the shared version; no behavior change (default arg matches prior semantics).

The new gbrain check-resolvable CLI needs findRepoRoot too; importing from
doctor.ts would drag in DB/progress dependencies.

* feat: gbrain check-resolvable CLI wrapper

Standalone CLI gate over checkResolvable(). Exits 1 on any issue (warnings
or errors) per the README:259 contract, stricter than doctor's resolver_health
which ignores warnings. Doctor has 15 other checks to lean on; the standalone
command has nowhere to hide.

- Stable JSON envelope: {ok, skillsDir, report, autoFix, deferred, error, message}
- --fix auto-applies DRY fixes via autoFixDryViolations before re-checking
- --dry-run with --fix previews without writing; autoFix.fixed shows diff
- --verbose prints the deferred-checks note (Checks 5 + 6)
- --skills-dir PATH for hermetic test runs
- Permissive on unknown flags, matching lint/orphans/publish convention

Checks 5 (trigger routing eval) and 6 (brain filing) are tracked as separate
GitHub issues and surfaced via the deferred[] field in --json output.

Covered by 17 new test cases (flag parsing, JSON envelope shape, exit-code
regression gates, --fix wiring, --verbose output).

* chore: bump version and changelog (v0.16.4)

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

* chore: track check-resolvable issue-URL swap in TODOS

Defers the filing of GitHub tracking issues for Checks 5 (trigger routing
eval) and 6 (brain filing) plus the TBD-check-5/TBD-check-6 URL replacement
in src/commands/check-resolvable.ts. Unblocks merging PR #325.

* test: fix repo-root CI failure — assert parity, not path contents

The 'default arg uses process.cwd()' test asserted the returned path
matched /honolulu/, which is the local workspace name but not the CI
runner's checkout path (/home/runner/work/gbrain/gbrain). The test's
real purpose is behavioral parity: findRepoRoot() === findRepoRoot(cwd).
Assert that directly instead of pattern-matching paths.

---------

Co-authored-by: Claude Opus 4.7 <noreply@anthropic.com>

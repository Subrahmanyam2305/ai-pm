---
title: 'feat: add gbrain check-update command and auto-update agent workflow (#15)'
type: commit
slug: commit-f541f04
createdAt: '2026-04-09T22:25:04Z'
sha: f541f045d214a0f79742e1061b12b898f4651dc6
short_sha: f541f04
author: garrytan
date: '2026-04-09T22:25:04Z'
message: |-
  feat: add gbrain check-update command and auto-update agent workflow (#15)

  * feat: add `gbrain check-update` command for auto-update notifications

  Deterministic collector that checks GitHub Releases for new versions,
  compares semver (minor+ only, skips patches), and fetches changelog diffs.
  Exports `detectInstallMethod()` from upgrade.ts for reuse. Includes 15
  unit tests covering version comparison, CLI wiring, and error handling.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * test: add E2E upgrade tests against real GitHub API

  Exercises check-update CLI end-to-end: valid JSON output, human-readable
  mode, help text, graceful no-releases handling, and version comparison
  wiring. Skips gracefully when network is unavailable.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * docs: add SKILLPACK Section 17 — auto-update notifications

  Full agent playbook for the update lifecycle: check, notify, consent,
  upgrade, skills refresh, schema sync, report. Includes standalone
  self-update for skillpack-only users via version markers and raw
  GitHub URL fetching. Adds version markers to both SKILLPACK and
  RECOMMENDED_SCHEMA headers.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * feat: add auto-update step 7 to install paste, setup Phase G, migrations dir

  Adds step 7 to the OpenClaw install paste (default-on update checks).
  Setup skill gets Phase G (conditional offer for manual installs) and
  schema state tracking via ~/.gbrain/update-state.json. Creates
  skills/migrations/ directory for version-specific upgrade directives.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * docs: update CLAUDE.md with E2E test DB lifecycle, migration conventions

  Adds E2E test DB lifecycle instructions (spin up, run, tear down).
  Documents version migration convention (skills/migrations/v[version].md)
  and schema state tracking (~/.gbrain/update-state.json). Updates test
  file counts.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * fix: broken semver comparison in extractChangelogBetween

  The version range check compared minor versions without guarding on
  major being equal, causing incorrect changelog entries to be captured
  (e.g., v0.5.0 would match when upgrading from v1.2.0). Extracted
  semverGt/semverLte helpers for correct comparisons. Added 5 tests
  for extractChangelogBetween covering cross-major, same-version, and
  malformed input cases.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * chore: bump version and changelog (v0.4.1)

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  ---------

  Co-authored-by: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/f541f045d214a0f79742e1061b12b898f4651dc6
---
# feat: add gbrain check-update command and auto-update agent workflow (#15)

**Author**: Garry Tan
**Date**: 2026-04-09T22:25:04Z
**SHA**: f541f045d214a0f79742e1061b12b898f4651dc6


* feat: add `gbrain check-update` command for auto-update notifications

Deterministic collector that checks GitHub Releases for new versions,
compares semver (minor+ only, skips patches), and fetches changelog diffs.
Exports `detectInstallMethod()` from upgrade.ts for reuse. Includes 15
unit tests covering version comparison, CLI wiring, and error handling.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* test: add E2E upgrade tests against real GitHub API

Exercises check-update CLI end-to-end: valid JSON output, human-readable
mode, help text, graceful no-releases handling, and version comparison
wiring. Skips gracefully when network is unavailable.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* docs: add SKILLPACK Section 17 — auto-update notifications

Full agent playbook for the update lifecycle: check, notify, consent,
upgrade, skills refresh, schema sync, report. Includes standalone
self-update for skillpack-only users via version markers and raw
GitHub URL fetching. Adds version markers to both SKILLPACK and
RECOMMENDED_SCHEMA headers.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* feat: add auto-update step 7 to install paste, setup Phase G, migrations dir

Adds step 7 to the OpenClaw install paste (default-on update checks).
Setup skill gets Phase G (conditional offer for manual installs) and
schema state tracking via ~/.gbrain/update-state.json. Creates
skills/migrations/ directory for version-specific upgrade directives.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* docs: update CLAUDE.md with E2E test DB lifecycle, migration conventions

Adds E2E test DB lifecycle instructions (spin up, run, tear down).
Documents version migration convention (skills/migrations/v[version].md)
and schema state tracking (~/.gbrain/update-state.json). Updates test
file counts.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* fix: broken semver comparison in extractChangelogBetween

The version range check compared minor versions without guarding on
major being equal, causing incorrect changelog entries to be captured
(e.g., v0.5.0 would match when upgrading from v1.2.0). Extracted
semverGt/semverLte helpers for correct comparisons. Added 5 tests
for extractChangelogBetween covering cross-major, same-version, and
malformed input cases.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* chore: bump version and changelog (v0.4.1)

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

---------

Co-authored-by: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

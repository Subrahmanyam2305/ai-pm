---
title: >-
  v0.28.3 feat(recipes): restart-sweep — detect dropped Telegram messages after
  gateway restarts (#675)
type: commit
slug: commit-e744eda
createdAt: '2026-05-06T23:32:11Z'
sha: e744eda66c9f782911f9535b64c79f8651de7911
short_sha: e744eda
author: garrytan-agents
date: '2026-05-06T23:32:11Z'
message: >-
  v0.28.3 feat(recipes): restart-sweep — detect dropped Telegram messages after
  gateway restarts (#675)


  * feat(recipes): add restart-sweep — detect dropped messages after gateway
  restarts


  Adds a tool to detect Telegram messages dropped during OpenClaw gateway
  restarts

  by analyzing session state patterns.


  Features:

  - Detects sessions with abortedLastRun flag (primary heuristic)

  - Identifies timing gaps (active before restart, silent after)

  - Configurable alert modes (Telegram, stdout)

  - Environment-based configuration

  - Comprehensive test suite

  - PII-scrubbed for public use


  The tool addresses webhook message loss that occurs when the gateway restarts

  while messages are in-flight. Unlike long-polling, webhooks cannot replay

  missed messages, making this detection crucial for production reliability.


  * feat(recipes): reshape restart-sweep into single .md recipe + harden script


  Reshape the directory-shaped recipes/restart-sweep/ into a single

  self-contained recipes/restart-sweep.md with the (fixed) script inlined

  as a fenced code block. The recipe loader at integrations.ts:445-485 only

  discovers *.md, so the directory shape was invisible.


  Eight script fixes:

  1. Newline double-escape ('\\n' → '\n') at 8 sites

  2. Hard-coded /tmp/ paths → ~/.gbrain/integrations/restart-sweep/ (honors
     GBRAIN_HOME); bootstrap-log path env-overridable via OPENCLAW_BOOTSTRAP_LOG
  3. exec() of interpolated string → execFile with argv array (no shell)

  4. Idempotency: loadAlerted/saveAlerted helpers, atomic tmp+rename, corrupt-
     JSON recovery, 30-day prune
  5. Aggressive heuristic gated behind OPENCLAW_RESTART_SWEEP_AGGRESSIVE=1
     (default OFF — false-positive prone during quiet periods)
  6. Old directory shape removed

  7. Env reads moved from module top-level to constructor (fixes the import-
     time-snapshot bug that made tests semantically bogus)
  8. Cooldown layer keyed on (sessionKey, lastAlertedAt) with 6h re-alert
     threshold — prevents re-alerting forever when the bootstrap log is
     missing and restartTime is synthesized fresh each run

  Recipe body adds a Cron environment troubleshooting section with the

  wrapper-script pattern (set -a; source .env; set +a; exec node ...) plus

  explicit PATH= line for the cron entry. Plus a TODO line pointing at

  docs/guides/plugin-handlers.md as the v2 upgrade path (registered Minion

  handler in the openclaw repo for queue-backed idempotency).


  Tests: 27 bun:test cases (12 ported + 14 new + 1 sentinel-shape guard).

  The extractor anchors on <!-- restart-sweep:script --> sentinel and salts

  the tmp filename to bypass the ESM import cache. A separate test asserts

  the sentinel itself is present so future doc edits dropping it fail loud.


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  * chore: bump version and changelog (v0.28.3)


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  * docs: sync README + CLAUDE.md for v0.28.3 restart-sweep recipe


  - README.md: add restart-sweep row to "Getting Data In" recipes table

  - CLAUDE.md: add test/restart-sweep.test.ts to the unit-test inventory

  - llms-full.txt: regenerated via bun run build:llms


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  ---------


  Co-authored-by: garrytan-agents <garrytan-agents@users.noreply.github.com>

  Co-authored-by: Garry Tan <garrytan@gmail.com>

  Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/e744eda66c9f782911f9535b64c79f8651de7911
---
# v0.28.3 feat(recipes): restart-sweep — detect dropped Telegram messages after gateway restarts (#675)

**Author**: garrytan-agents
**Date**: 2026-05-06T23:32:11Z
**SHA**: e744eda66c9f782911f9535b64c79f8651de7911


* feat(recipes): add restart-sweep — detect dropped messages after gateway restarts

Adds a tool to detect Telegram messages dropped during OpenClaw gateway restarts
by analyzing session state patterns.

Features:
- Detects sessions with abortedLastRun flag (primary heuristic)
- Identifies timing gaps (active before restart, silent after)
- Configurable alert modes (Telegram, stdout)
- Environment-based configuration
- Comprehensive test suite
- PII-scrubbed for public use

The tool addresses webhook message loss that occurs when the gateway restarts
while messages are in-flight. Unlike long-polling, webhooks cannot replay
missed messages, making this detection crucial for production reliability.

* feat(recipes): reshape restart-sweep into single .md recipe + harden script

Reshape the directory-shaped recipes/restart-sweep/ into a single
self-contained recipes/restart-sweep.md with the (fixed) script inlined
as a fenced code block. The recipe loader at integrations.ts:445-485 only
discovers *.md, so the directory shape was invisible.

Eight script fixes:
1. Newline double-escape ('\\n' → '\n') at 8 sites
2. Hard-coded /tmp/ paths → ~/.gbrain/integrations/restart-sweep/ (honors
   GBRAIN_HOME); bootstrap-log path env-overridable via OPENCLAW_BOOTSTRAP_LOG
3. exec() of interpolated string → execFile with argv array (no shell)
4. Idempotency: loadAlerted/saveAlerted helpers, atomic tmp+rename, corrupt-
   JSON recovery, 30-day prune
5. Aggressive heuristic gated behind OPENCLAW_RESTART_SWEEP_AGGRESSIVE=1
   (default OFF — false-positive prone during quiet periods)
6. Old directory shape removed
7. Env reads moved from module top-level to constructor (fixes the import-
   time-snapshot bug that made tests semantically bogus)
8. Cooldown layer keyed on (sessionKey, lastAlertedAt) with 6h re-alert
   threshold — prevents re-alerting forever when the bootstrap log is
   missing and restartTime is synthesized fresh each run

Recipe body adds a Cron environment troubleshooting section with the
wrapper-script pattern (set -a; source .env; set +a; exec node ...) plus
explicit PATH= line for the cron entry. Plus a TODO line pointing at
docs/guides/plugin-handlers.md as the v2 upgrade path (registered Minion
handler in the openclaw repo for queue-backed idempotency).

Tests: 27 bun:test cases (12 ported + 14 new + 1 sentinel-shape guard).
The extractor anchors on <!-- restart-sweep:script --> sentinel and salts
the tmp filename to bypass the ESM import cache. A separate test asserts
the sentinel itself is present so future doc edits dropping it fail loud.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* chore: bump version and changelog (v0.28.3)

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* docs: sync README + CLAUDE.md for v0.28.3 restart-sweep recipe

- README.md: add restart-sweep row to "Getting Data In" recipes table
- CLAUDE.md: add test/restart-sweep.test.ts to the unit-test inventory
- llms-full.txt: regenerated via bun run build:llms

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

---------

Co-authored-by: garrytan-agents <garrytan-agents@users.noreply.github.com>
Co-authored-by: Garry Tan <garrytan@gmail.com>
Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

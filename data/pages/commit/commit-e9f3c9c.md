---
title: 'docs: live sync setup + verification runbook + API key loading (#24)'
type: commit
slug: commit-e9f3c9c
createdAt: '2026-04-10T17:23:59Z'
sha: e9f3c9c24d36a8bbef85ea55411cfe3001d342a3
short_sha: e9f3c9c
author: garrytan
date: '2026-04-10T17:23:59Z'
message: |-
  docs: live sync setup + verification runbook + API key loading (#24)

  * docs: add SKILLPACK Section 18 — Live Sync (MUST ADD)

  Contract-first guide for keeping the vector DB in sync with the brain
  repo. Documents the pooler prerequisite (Session mode required for
  transactions), sync + embed primitives, four example approaches (cron,
  --watch, webhook, git hook), isSyncable exclusions, silent skip warning,
  and OpenClaw/Hermes cron registration examples.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * docs: add GBRAIN_VERIFY.md installation verification runbook

  Six-check runbook: schema (doctor), skillpack loaded, auto-update,
  live sync (coverage check + embed check + end-to-end push-and-search
  test), embedding coverage, brain-first lookup protocol. Emphasizes
  "sync ran" != "sync worked" — the real test is searching for corrected
  text after a push.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * docs: add setup Phases H (Live Sync) and I (Verification)

  Phase H: MUST ADD live sync setup — pooler prerequisite check, automatic
  sync configuration (agent picks approach), sync+embed chaining, coverage
  verification. Phase I: run GBRAIN_VERIFY.md end-to-end before declaring
  setup complete.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * docs: add install steps 8-9 (live sync + verification)

  Step 8: set up automatic sync with SKILLPACK Section 18 reference.
  Step 9: run GBRAIN_VERIFY.md runbook. Add GBRAIN_VERIFY.md to docs
  section.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * docs: add API key loading instructions to CLAUDE.md

  Source ~/.zshrc before running Tier 2 tests so OPENAI_API_KEY and
  ANTHROPIC_API_KEY are available. Without this, embedding and skills
  tests skip silently.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * chore: bump version to v0.5.0

  Live sync, verification runbook, API key loading instructions.
  Version markers updated in SKILLPACK and RECOMMENDED_SCHEMA.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * docs: add anti-hand-roll rule to skill routing in CLAUDE.md

  Explicitly prohibit manually running git commit + push + gh pr create
  when /ship is available. /ship handles VERSION, CHANGELOG,
  document-release, reviews, and coverage audit. Hand-rolling skips
  all of these. Added "commit and ship" / "push and ship" variants
  to the ship routing rule.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * docs: changelog voice rule + rewrite 0.5.0 changelog to sell the upgrade

  CLAUDE.md: add changelog voice guidance — lead with benefits, not
  implementation details. Make users want to upgrade.

  CHANGELOG: rewrite 0.5.0 entries from dry feature descriptions to
  capability-focused bullets ("your brain never falls behind" not
  "SKILLPACK Section 18 added").

  SKILLPACK Section 17: update the auto-update message template to
  instruct agents to sell the upgrade, not just summarize the diff.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * docs: add v0.5.0 migration directive for live sync + verification

  Agents upgrading from v0.4.x will automatically: check their pooler
  connection string, set up automatic sync, and run the verification
  runbook. Without this migration file, upgrading agents would learn
  about live sync (by re-reading Section 18) but wouldn't set it up.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * docs: sharpen migration file guidance in CLAUDE.md

  Replace vague "requires agent action" with concrete trigger list:
  new setup steps existing users don't have, MUST ADD skillpack sections,
  schema changes, deprecated commands, new verification steps, new crons.
  Add the key test: "if an existing user upgrades and does nothing else,
  will their brain work worse?"

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * docs: make Section 17 upgrade flow work for direct user requests

  Section 17 was structured as a cron-initiated flow only. An agent
  handling "upgrade gbrain" might just run the command and stop, missing
  the post-upgrade steps where the value is (re-read skills, run
  migrations, schema sync). Added explicit entry point for direct
  upgrade requests. Made Steps 2-4 more concrete about where to find
  files and why migrations can't be skipped.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * test: add E2E sync tests — git-to-DB pipeline (11 tests)

  Tests the full sync lifecycle against real Postgres+pgvector:
  - First sync imports all pages from a git repo
  - Second sync with no changes returns up_to_date
  - Incremental sync picks up new files (add → commit → sync → verify)
  - Incremental sync picks up modifications — THE CRITICAL TEST:
    corrected text appears in DB and keyword search after sync
  - Incremental sync handles deletes
  - Non-syncable files are excluded (README, .raw/, ops/)
  - Sync state (last_commit, last_run) persisted to config
  - Sync logged to ingest_log
  - --full reimports everything
  - --dry-run shows changes without applying

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * docs: strengthen CLAUDE.md to always run ALL test tiers

  Replace passive "source zshrc" suggestion with ALWAYS directive.
  Explicitly state that "run all tests" means ALL tiers including
  Tier 2 with API keys. Do not skip Tier 2 just because keys need
  loading.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  * fix: Tier 2 E2E tests — correct openclaw CLI invocation

  The tests used `openclaw -p` which doesn't exist. The correct command
  is `openclaw agent --local --agent <id> --message <prompt>`. Also fixed
  JSON output parsing (structured JSON goes to stderr, not stdout — use
  non-JSON mode instead). Fixed ingest test to assert on agent response
  text rather than test DB state (the agent writes to its own configured
  DB, not the ephemeral test DB).

  82 tests pass, 0 fail, 0 skip across all 5 E2E files.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

  ---------

  Co-authored-by: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/e9f3c9c24d36a8bbef85ea55411cfe3001d342a3
---
# docs: live sync setup + verification runbook + API key loading (#24)

**Author**: Garry Tan
**Date**: 2026-04-10T17:23:59Z
**SHA**: e9f3c9c24d36a8bbef85ea55411cfe3001d342a3


* docs: add SKILLPACK Section 18 — Live Sync (MUST ADD)

Contract-first guide for keeping the vector DB in sync with the brain
repo. Documents the pooler prerequisite (Session mode required for
transactions), sync + embed primitives, four example approaches (cron,
--watch, webhook, git hook), isSyncable exclusions, silent skip warning,
and OpenClaw/Hermes cron registration examples.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* docs: add GBRAIN_VERIFY.md installation verification runbook

Six-check runbook: schema (doctor), skillpack loaded, auto-update,
live sync (coverage check + embed check + end-to-end push-and-search
test), embedding coverage, brain-first lookup protocol. Emphasizes
"sync ran" != "sync worked" — the real test is searching for corrected
text after a push.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* docs: add setup Phases H (Live Sync) and I (Verification)

Phase H: MUST ADD live sync setup — pooler prerequisite check, automatic
sync configuration (agent picks approach), sync+embed chaining, coverage
verification. Phase I: run GBRAIN_VERIFY.md end-to-end before declaring
setup complete.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* docs: add install steps 8-9 (live sync + verification)

Step 8: set up automatic sync with SKILLPACK Section 18 reference.
Step 9: run GBRAIN_VERIFY.md runbook. Add GBRAIN_VERIFY.md to docs
section.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* docs: add API key loading instructions to CLAUDE.md

Source ~/.zshrc before running Tier 2 tests so OPENAI_API_KEY and
ANTHROPIC_API_KEY are available. Without this, embedding and skills
tests skip silently.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* chore: bump version to v0.5.0

Live sync, verification runbook, API key loading instructions.
Version markers updated in SKILLPACK and RECOMMENDED_SCHEMA.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* docs: add anti-hand-roll rule to skill routing in CLAUDE.md

Explicitly prohibit manually running git commit + push + gh pr create
when /ship is available. /ship handles VERSION, CHANGELOG,
document-release, reviews, and coverage audit. Hand-rolling skips
all of these. Added "commit and ship" / "push and ship" variants
to the ship routing rule.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* docs: changelog voice rule + rewrite 0.5.0 changelog to sell the upgrade

CLAUDE.md: add changelog voice guidance — lead with benefits, not
implementation details. Make users want to upgrade.

CHANGELOG: rewrite 0.5.0 entries from dry feature descriptions to
capability-focused bullets ("your brain never falls behind" not
"SKILLPACK Section 18 added").

SKILLPACK Section 17: update the auto-update message template to
instruct agents to sell the upgrade, not just summarize the diff.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* docs: add v0.5.0 migration directive for live sync + verification

Agents upgrading from v0.4.x will automatically: check their pooler
connection string, set up automatic sync, and run the verification
runbook. Without this migration file, upgrading agents would learn
about live sync (by re-reading Section 18) but wouldn't set it up.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* docs: sharpen migration file guidance in CLAUDE.md

Replace vague "requires agent action" with concrete trigger list:
new setup steps existing users don't have, MUST ADD skillpack sections,
schema changes, deprecated commands, new verification steps, new crons.
Add the key test: "if an existing user upgrades and does nothing else,
will their brain work worse?"

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* docs: make Section 17 upgrade flow work for direct user requests

Section 17 was structured as a cron-initiated flow only. An agent
handling "upgrade gbrain" might just run the command and stop, missing
the post-upgrade steps where the value is (re-read skills, run
migrations, schema sync). Added explicit entry point for direct
upgrade requests. Made Steps 2-4 more concrete about where to find
files and why migrations can't be skipped.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* test: add E2E sync tests — git-to-DB pipeline (11 tests)

Tests the full sync lifecycle against real Postgres+pgvector:
- First sync imports all pages from a git repo
- Second sync with no changes returns up_to_date
- Incremental sync picks up new files (add → commit → sync → verify)
- Incremental sync picks up modifications — THE CRITICAL TEST:
  corrected text appears in DB and keyword search after sync
- Incremental sync handles deletes
- Non-syncable files are excluded (README, .raw/, ops/)
- Sync state (last_commit, last_run) persisted to config
- Sync logged to ingest_log
- --full reimports everything
- --dry-run shows changes without applying

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* docs: strengthen CLAUDE.md to always run ALL test tiers

Replace passive "source zshrc" suggestion with ALWAYS directive.
Explicitly state that "run all tests" means ALL tiers including
Tier 2 with API keys. Do not skip Tier 2 just because keys need
loading.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* fix: Tier 2 E2E tests — correct openclaw CLI invocation

The tests used `openclaw -p` which doesn't exist. The correct command
is `openclaw agent --local --agent <id> --message <prompt>`. Also fixed
JSON output parsing (structured JSON goes to stderr, not stdout — use
non-JSON mode instead). Fixed ingest test to assert on agent response
text rather than test DB state (the agent writes to its own configured
DB, not the ephemeral test DB).

82 tests pass, 0 fail, 0 skip across all 5 E2E files.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

---------

Co-authored-by: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

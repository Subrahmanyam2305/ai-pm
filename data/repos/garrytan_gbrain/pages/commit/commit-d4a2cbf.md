---
title: 'v0.33.2.1 docs: fork-PR workflow for garrytan-agents (#992)'
type: commit
slug: commit-d4a2cbf
createdAt: '2026-05-14T15:36:50Z'
sha: d4a2cbf834945364c08d2241ba3023d11df50444
short_sha: d4a2cbf
author: garrytan
date: '2026-05-14T15:36:50Z'
message: |-
  v0.33.2.1 docs: fork-PR workflow for garrytan-agents (#992)

  * docs(CLAUDE.md): add workflow for fork PRs from garrytan-agents

  Fork PRs from non-collaborator accounts don't receive base-repo secrets on
  pull_request events, so CI jobs needing ANTHROPIC_API_KEY / OPENAI_API_KEY
  fail with empty-env auth errors. Document the move-branch-to-base-repo
  workflow as the narrow-scope alternative to adding the account as a
  collaborator or flipping the repo-wide fork-secret toggle.

  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

  * chore: bump version and changelog (v0.33.3.1)

  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

  * chore: rebump to v0.33.2.1

  Per user direction: ship as v0.33.2.1 instead of v0.33.3.1.
  0.33.2.x is unclaimed in the queue (PR #934 holds 0.33.3.0).

  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

  ---------

  Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/d4a2cbf834945364c08d2241ba3023d11df50444
---
# v0.33.2.1 docs: fork-PR workflow for garrytan-agents (#992)

**Author**: Garry Tan
**Date**: 2026-05-14T15:36:50Z
**SHA**: d4a2cbf834945364c08d2241ba3023d11df50444


* docs(CLAUDE.md): add workflow for fork PRs from garrytan-agents

Fork PRs from non-collaborator accounts don't receive base-repo secrets on
pull_request events, so CI jobs needing ANTHROPIC_API_KEY / OPENAI_API_KEY
fail with empty-env auth errors. Document the move-branch-to-base-repo
workflow as the narrow-scope alternative to adding the account as a
collaborator or flipping the repo-wide fork-secret toggle.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* chore: bump version and changelog (v0.33.3.1)

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* chore: rebump to v0.33.2.1

Per user direction: ship as v0.33.2.1 instead of v0.33.3.1.
0.33.2.x is unclaimed in the queue (PR #934 holds 0.33.3.0).

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

---------

Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

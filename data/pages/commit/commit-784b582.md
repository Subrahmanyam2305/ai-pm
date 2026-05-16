---
title: 'docs: fix install block from agent feedback'
type: commit
slug: commit-784b582
createdAt: '2026-04-12T18:28:23Z'
sha: 784b582c6da499eed9cd5857df8a586a4dbb8376
short_sha: 784b582
author: garrytan
date: '2026-04-12T18:28:23Z'
message: |-
  docs: fix install block from agent feedback

  - Anthropic key is optional (graceful fallback), not required
  - Remove fragile shell sourcing, add PATH export + restart note
  - Integrations: ask user which ones, not "set up EVERY recipe"
  - Note gbrain integrations doctor needs at least one configured

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/784b582c6da499eed9cd5857df8a586a4dbb8376
---
# docs: fix install block from agent feedback

**Author**: Garry Tan
**Date**: 2026-04-12T18:28:23Z
**SHA**: 784b582c6da499eed9cd5857df8a586a4dbb8376


- Anthropic key is optional (graceful fallback), not required
- Remove fragile shell sourcing, add PATH export + restart note
- Integrations: ask user which ones, not "set up EVERY recipe"
- Note gbrain integrations doctor needs at least one configured

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

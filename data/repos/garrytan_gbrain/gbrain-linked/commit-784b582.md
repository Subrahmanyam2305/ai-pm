---
title: 'docs: fix install block from agent feedback'
type: commit
tags:
  - commit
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

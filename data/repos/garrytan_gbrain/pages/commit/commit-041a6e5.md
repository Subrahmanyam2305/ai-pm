---
title: 'fix: validate required CLI params before calling handler'
type: commit
slug: commit-041a6e5
createdAt: '2026-04-09T18:21:35Z'
sha: 041a6e51cb37508838436034d5730efc0ae88c25
short_sha: 041a6e5
author: garrytan
date: '2026-04-09T18:21:35Z'
message: |-
  fix: validate required CLI params before calling handler

  gbrain get with no args now shows "Usage: gbrain get <slug>" instead of
  leaking a raw Postgres driver error (UNDEFINED_VALUE).

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/041a6e51cb37508838436034d5730efc0ae88c25
---
# fix: validate required CLI params before calling handler

**Author**: Garry Tan
**Date**: 2026-04-09T18:21:35Z
**SHA**: 041a6e51cb37508838436034d5730efc0ae88c25


gbrain get with no args now shows "Usage: gbrain get <slug>" instead of
leaking a raw Postgres driver error (UNDEFINED_VALUE).

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

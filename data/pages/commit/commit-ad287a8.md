---
title: 'fix: add explicit test timeouts for CLI subprocess E2E tests'
type: commit
slug: commit-ad287a8
createdAt: '2026-04-10T22:37:59Z'
sha: ad287a84af08ff3fd62c746f8dbc229f53ab9824
short_sha: ad287a8
author: garrytan
date: '2026-04-10T22:37:59Z'
message: |-
  fix: add explicit test timeouts for CLI subprocess E2E tests

  CLI subprocess tests (Setup Journey, Doctor Command, Parallel Import)
  spawn `bun run src/cli.ts` which takes several seconds to JIT compile +
  connect. The Bun test framework default 5000ms per-test timeout is too
  tight for CI. Added 30-60s timeouts matching each subprocess's own
  timeout to prevent false failures.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/ad287a84af08ff3fd62c746f8dbc229f53ab9824
---
# fix: add explicit test timeouts for CLI subprocess E2E tests

**Author**: Garry Tan
**Date**: 2026-04-10T22:37:59Z
**SHA**: ad287a84af08ff3fd62c746f8dbc229f53ab9824


CLI subprocess tests (Setup Journey, Doctor Command, Parallel Import)
spawn `bun run src/cli.ts` which takes several seconds to JIT compile +
connect. The Bun test framework default 5000ms per-test timeout is too
tight for CI. Added 30-60s timeouts matching each subprocess's own
timeout to prevent false failures.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

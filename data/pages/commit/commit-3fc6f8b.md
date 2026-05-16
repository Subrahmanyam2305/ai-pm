---
title: 'fix: advisory lock in initSchema() prevents deadlock on concurrent DDL'
type: commit
slug: commit-3fc6f8b
createdAt: '2026-04-10T21:37:59Z'
sha: 3fc6f8b943cf2f1e1a550c136643cf5919ca5414
short_sha: 3fc6f8b
author: garrytan
date: '2026-04-10T21:37:59Z'
message: |-
  fix: advisory lock in initSchema() prevents deadlock on concurrent DDL

  When multiple processes call initSchema() concurrently (e.g., test setup +
  CLI subprocess, or parallel workers during E2E tests), the schema SQL's
  DROP TRIGGER + CREATE TRIGGER statements acquire AccessExclusiveLock on
  different tables, causing deadlocks.

  Fix: pg_advisory_lock(42) serializes all initSchema() calls within the
  same database. The lock is session-scoped and released in a finally block.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/3fc6f8b943cf2f1e1a550c136643cf5919ca5414
---
# fix: advisory lock in initSchema() prevents deadlock on concurrent DDL

**Author**: Garry Tan
**Date**: 2026-04-10T21:37:59Z
**SHA**: 3fc6f8b943cf2f1e1a550c136643cf5919ca5414


When multiple processes call initSchema() concurrently (e.g., test setup +
CLI subprocess, or parallel workers during E2E tests), the schema SQL's
DROP TRIGGER + CREATE TRIGGER statements acquire AccessExclusiveLock on
different tables, causing deadlocks.

Fix: pg_advisory_lock(42) serializes all initSchema() calls within the
same database. The lock is session-scoped and released in a finally block.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

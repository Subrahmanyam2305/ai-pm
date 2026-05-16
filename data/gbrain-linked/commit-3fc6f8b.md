---
title: 'fix: advisory lock in initSchema() prevents deadlock on concurrent DDL'
type: commit
tags:
  - commit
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

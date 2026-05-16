---
title: Refresh source last_sync_at on up-to-date sync
type: issue
slug: issue-968
createdAt: '2026-05-13T17:05:36Z'
number: 968
state: open
labels: []
author: shandutta
assignees: []
comments: 0
created_at: '2026-05-13T17:05:36Z'
url: 'https://github.com/garrytan/gbrain/issues/968'
---
# Refresh source last_sync_at on up-to-date sync

**State**: open | **Labels**: none
**Author**: shandutta | **Comments**: 0

## Summary

`gbrain sync --source <id>` can return `up_to_date` without refreshing `sources.last_sync_at`. That makes `gbrain doctor` continue warning that the source is stale even immediately after a successful no-op sync.

## Repro

1. Have a configured source whose repo HEAD matches `sync.last_commit`.
2. Set `sources.last_sync_at` to an old timestamp.
3. Run:
   ```bash
   gbrain sync --source default --no-embed --no-extract
   gbrain doctor --json
   ```

## Observed

`gbrain sync` reports up-to-date / no content changes, but `gbrain doctor` still reports:

```text
sync_freshness: Source 'default' last synced <N>h ago. Run `gbrain sync --source <id>` to refresh
```

## Expected

A successful source sync attempt should refresh `sources.last_sync_at` even if there are no content changes, so the doctor freshness check reflects that the source was checked.

## Local patch tested

I added a small helper in `src/commands/sync.ts` to update `sources.last_sync_at = now()` when `performSync` returns `status: 'up_to_date'` for a source-backed sync, plus a regression test in `test/sync.test.ts`.

Verification:

```bash
bun test test/sync.test.ts
# pass

gbrain sync --source default --no-embed --no-extract
gbrain doctor --json
# healthy / 100 locally
```


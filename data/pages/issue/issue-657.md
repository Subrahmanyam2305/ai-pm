---
title: >-
  No automatic schema migration v0.18 → v0.27 — existing brain.pglite breaks
  queries
type: issue
slug: issue-657
createdAt: '2026-05-05T19:02:18Z'
number: 657
state: closed
labels: []
author: WilliamCourterWelch
assignees: []
comments: 1
created_at: '2026-05-05T19:02:18Z'
closed_at: '2026-05-10T03:35:17Z'
url: 'https://github.com/garrytan/gbrain/issues/657'
---
# No automatic schema migration v0.18 → v0.27 — existing brain.pglite breaks queries

**State**: closed | **Labels**: none
**Author**: WilliamCourterWelch | **Comments**: 1

Existing `brain.pglite` databases created with v0.18.x fail on v0.27.x because v0.27 expects new columns that don't exist in the v0.18 schema.

## Errors observed (all on the same v0.18-created brain.pglite, after upgrading to v0.27.0)

```
$ gbrain query "test"
column cc.search_vector does not exist

$ gbrain doctor
[FAIL] connection: column "deleted_at" does not exist
Health score: 75/100. Failed checks found.

$ gbrain embed --all
Error embedding readme: column "language" of relation "content_chunks" does not exist
```

## Reproduction

1. Install v0.18.2 (e.g., via the install path that was canonical at that time)
2. Populate brain: `gbrain init --pglite`, then import some markdown
3. Upgrade to v0.27.0 (clone + bun install + bun link)
4. Run any query, doctor, or embed command on the existing brain.pglite

## Expected

`gbrain init` or first-connect-on-new-binary should:
- Detect the old schema version
- Run idempotent migrations to add missing columns / tables
- OR provide `gbrain migrate-schema` as a separate command with clear output

## Workaround

Backup and wipe:

```bash
mv ~/.gbrain/brain.pglite ~/.gbrain/brain.pglite.v018-backup
gbrain init --pglite
gbrain import ~/.gstack  # or wherever your synced markdown lives
gbrain embed --all
```

This works (verified) but loses any local-only state, requires re-import, re-embed, and re-register all sources. Painful for users with large brains. Especially confusing for non-developer users (the "personal knowledge brain" target audience).

## Why this matters

The v0.18 → v0.27 jump is significant (multiple schema changes). Users on v0.18 will hit this whenever they upgrade. There's no version-skew warning anywhere — the binary just runs and queries fail with cryptic "column does not exist" errors.

A migration path is the difference between "upgrade is safe" and "upgrade requires re-onboarding."


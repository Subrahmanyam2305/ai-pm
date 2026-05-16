---
title: 'apply-migrations --yes hangs/wedges on v0.13.0 — SIGKILL''d, never completes'
type: issue
slug: issue-373
createdAt: '2026-04-24T00:08:52Z'
number: 373
state: closed
labels: []
author: papiofficial
assignees: []
comments: 1
created_at: '2026-04-24T00:08:52Z'
closed_at: '2026-05-10T03:35:20Z'
url: 'https://github.com/garrytan/gbrain/issues/373'
---
# apply-migrations --yes hangs/wedges on v0.13.0 — SIGKILL'd, never completes

**State**: closed | **Labels**: none
**Author**: papiofficial | **Comments**: 1

## Environment

- gbrain: 0.18.2 (upgraded today via `git clone` + `bun install` + `bun link`, correct method per #218)
- PGLite brain at `~/.gbrain/brain.pglite`
- macOS arm64

## What happened

After upgrading to v0.18.2, `gbrain doctor` reports:

```
[FAIL] minions_migration: MINIONS HALF-INSTALLED (partial migration: 0.13.0, 0.13.1, 0.16.0). Run: gbrain apply-migrations --yes
[WARN] schema_version: Version 10, latest is 24. Fix: gbrain apply-migrations --yes
```

Running `gbrain apply-migrations --force-retry 0.13.0` writes the retry marker, then `gbrain apply-migrations --yes` starts but hangs indefinitely:

```
⚠️  Schema version 10 is behind latest 24.
=== Applying migration v0.13.1: BrainWriter integrity + grandfather protection for existing pages. ===
[hangs here — process killed by SIGKILL after timeout]
```

`gbrain init --migrate-only` also hangs at the same point and is SIGTERM'd.

No output in `~/.gbrain/upgrade-errors.jsonl` (file exists but empty).

## Impact

- Schema stuck at version 10 (latest 24)
- 10 sync failures due to missing `source_id` column (pre-migration schema)
- gbrain query/import still functional against old schema

## Steps to reproduce

1. Clone fresh, `bun install && bun link`
2. Have existing `brain.pglite` at schema v10
3. Run `gbrain apply-migrations --yes`
4. Process hangs indefinitely at v0.13.1

## Related

- #218 (bun global install / postinstall blocking)

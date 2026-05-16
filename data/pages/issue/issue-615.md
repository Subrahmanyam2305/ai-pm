---
title: >-
  Migration v0.11.0 fails: column "agent_name" does not exist (schema stuck at
  v24)
type: issue
slug: issue-615
createdAt: '2026-05-04T19:16:24Z'
number: 615
state: closed
labels: []
author: chasebleyl
assignees: []
comments: 1
created_at: '2026-05-04T19:16:24Z'
closed_at: '2026-05-10T03:35:21Z'
url: 'https://github.com/garrytan/gbrain/issues/615'
---
# Migration v0.11.0 fails: column "agent_name" does not exist (schema stuck at v24)

**State**: closed | **Labels**: none
**Author**: chasebleyl | **Comments**: 1

## Summary

After upgrading from `gbrain 0.18.2` → `0.26.6` (installed via `bun add -g github:garrytan/gbrain`), schema migrations are stuck in a half-applied state. `apply-migrations --yes` and `init --migrate-only` both fail at v0.11.0 (Minions) with `column "agent_name" does not exist`.

Postinstall message pointed here (#218).

## Environment

- gbrain: 0.26.6 (commit `9e2093f`, installed via `bun add -g github:garrytan/gbrain`)
- Engine: PGLite
- Prior version: 0.18.2 (npm tarball — was not garrytan/gbrain at that version, may explain the partial state)
- Pages: 86 (existing data, want to preserve)
- Schema version: 24, latest is 34
- Bun: 1.3.12
- OS: macOS Darwin 25.3.0

## Repro

```bash
bun add -g github:garrytan/gbrain  # 0.18.2 → 0.26.6
gbrain apply-migrations --yes --non-interactive
```

## Output

```
=== Applying migration v0.11.0: GBrain Minions — durable background agents ===
  Pre-v0.21 brain detected, applying forward-reference bootstrap
column "agent_name" does not exist
Phase A (schema) failed: Command failed: gbrain init --migrate-only. Aborting; re-run after fixing.
Migration v0.11.0 reported status=failed.
```

`gbrain init --migrate-only` produces only: `column "agent_name" does not exist`.

## Doctor

```
[WARN] resolver_health: Could not find skills directory
[FAIL] minions_migration: MINIONS HALF-INSTALLED (partial migration: 0.11.0). Run: gbrain apply-migrations --yes
[OK] connection: Connected, 86 pages
[WARN] schema_version: Version 24, latest is 34
[WARN] embeddings: No embeddings yet
[WARN] brain_score: 10/100
Health score: 45/100
```

`apply-migrations --yes` loops back to the same failure — no forward progress possible from CLI.

## Question

Is there a manual recovery path (SQL to add the missing `agent_name` column, or a way to force-reset the migrations table for v0.11.0) that preserves the 86 pages? Or is `gbrain migrate --to pglite` round-trip the recommended workaround?

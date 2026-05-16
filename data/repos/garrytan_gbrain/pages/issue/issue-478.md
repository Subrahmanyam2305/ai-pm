---
title: >-
  PGLite upgrade fails on brains with schema_version < 21: "column source_id
  does not exist" in initSchema()
type: issue
slug: issue-478
createdAt: '2026-04-27T17:04:04Z'
number: 478
state: closed
labels: []
author: anthopf
assignees: []
comments: 1
created_at: '2026-04-27T17:04:04Z'
closed_at: '2026-05-10T03:35:00Z'
url: 'https://github.com/garrytan/gbrain/issues/478'
---
# PGLite upgrade fails on brains with schema_version < 21: "column source_id does not exist" in initSchema()

**State**: closed | **Labels**: none
**Author**: anthopf | **Comments**: 1

## Summary

Upgrading a PGLite brain from gbrain ≤ v0.17.x to v0.18.0+ (target tested: v0.22.4) crashes during `initSchema()` with `column "source_id" does not exist`. The crash blocks all migrations from running, so the schema stays wedged at its pre-upgrade version.

This affects any user with a pre-v0.18 PGLite brain attempting to upgrade.

## Reproduction

1. Have a PGLite brain at `schema_version < 21` (e.g. a v0.10.2 install with `schema_version = 4`)
2. Upgrade gbrain source to v0.22.4 (in my case: archive copy + `bun install` + `bun link`)
3. Run `gbrain apply-migrations --yes` (or `gbrain init --migrate-only` directly)
4. Crash:

```
=== Applying migration v0.11.0: GBrain Minions — durable background agents ===
column "source_id" does not exist
Phase A (schema) failed: Command failed: gbrain init --migrate-only. Aborting; re-run after fixing.
Migration v0.11.0 reported status=failed.
```

Schema stays at the pre-upgrade version (4 in my case). `gbrain doctor` reports "MINIONS HALF-INSTALLED partial migration: 0.11.0" and health drops from 85 to 45.

## Root cause

`src/core/pglite-engine.ts` (lines ~88-91) applies the baseline `PGLITE_SCHEMA_SQL` BEFORE running `runMigrations()`:

```typescript
async initSchema(): Promise<void> {
  await this.db.exec(PGLITE_SCHEMA_SQL);          // ① baseline schema FIRST
  const { applied } = await runMigrations(this);  // ② migrations AFTER — never reached
}
```

`PGLITE_SCHEMA_SQL` (in `src/core/pglite-schema.ts`) contains:

```sql
CREATE TABLE IF NOT EXISTS pages (
  id        SERIAL PRIMARY KEY,
  source_id TEXT NOT NULL DEFAULT 'default'
            REFERENCES sources(id) ON DELETE CASCADE,
  ...
);
CREATE INDEX IF NOT EXISTS idx_pages_source_id ON pages(source_id);
```

On a pre-v0.18 brain:
1. `pages` already exists (without `source_id`) — `CREATE TABLE IF NOT EXISTS` is a no-op
2. `CREATE INDEX ... ON pages(source_id)` crashes because the column doesn't exist yet
3. `runMigrations()` is never reached, so migration v21 (which adds `pages.source_id`) never runs

Note: `runMigrations` correctly sorts by version ascending (`migrate.ts:~1186-1190`), so the disordered `MIGRATIONS` array (`...,14,23,22,21,20,15,16,24,...`) is not the issue. The bug is purely in the order of `initSchema` operations.

## Affected versions

| Brain pre-existing schema | Engine | Result |
|---|---|---|
| `>= 21` | PGLite | ✅ OK (`source_id` already exists) |
| `< 21` | PGLite | ❌ **CRASH** (this bug) |
| `< 21` | Postgres | ⚠️ Not verified (postgres-engine.ts has a different path with advisory locks) |
| Fresh init | PGLite | ✅ OK (table created with `source_id`) |

So this affects anyone upgrading from gbrain ≤ v0.17.x to v0.18.0+ on PGLite. Looks like an upgrade path that was never tested on PGLite (Postgres might have a different code path that handles it).

## Suggested fixes

Two options come to mind:

**(a)** Move the `source_id`-aware bits (the `REFERENCES sources(id)` constraint and the `idx_pages_source_id` index) out of `PGLITE_SCHEMA_SQL` and into the existing migration v21 (`pages_source_id_composite_unique`). Then `PGLITE_SCHEMA_SQL` only handles the truly base schema, and migrations handle every additive change including indices.

**(b)** Detect `schema_version < 21` early in `initSchema()` and run `runMigrations()` BEFORE applying `PGLITE_SCHEMA_SQL`. This way migrations bring the brain up to v21+ first, then the baseline schema is idempotent.

Option (a) feels more architecturally clean (baseline schema = "what's true at the latest version"). Option (b) is the smaller patch.

## Workaround attempted

Investigated upgrade by intermediate paliers (v0.10.2 → v0.11.0 → ... → v0.22.4) but the upstream repo has 0 git tags published (`git ls-remote --tags https://github.com/garrytan/gbrain.git` returns empty), so checking out specific intermediate versions isn't straightforward. And every version v0.18+ embeds the same problematic `PGLITE_SCHEMA_SQL`.

Currently rolled back to v0.10.2 stable (full backup taken before upgrade attempt — composite SHA-256 hash matches, baseline 26 pages / 51 chunks / health 85 preserved).

## Environment

- macOS Sonoma (Mac Mini M4 Pro)
- Bun v1.3.12
- gbrain target: v0.22.4 (from `gbrain-master` archive)
- gbrain previous: v0.10.2
- Engine: PGLite (`~/.gbrain/brain.pglite/`)
- Brain size: 26 pages / 51 chunks / 66 tags / schema_version=4

Happy to provide more diagnostic output if useful (`gbrain doctor` JSON, full migration crash log, etc.).

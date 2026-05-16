---
title: >-
  initSchema() runs SCHEMA_SQL before migrations; schema-embedded
  forward-references v0.13 columns, breaking all upgrades
type: issue
slug: issue-243
createdAt: '2026-04-20T05:44:25Z'
number: 243
state: closed
labels: []
author: tomatkins
assignees: []
comments: 2
created_at: '2026-04-20T05:44:25Z'
closed_at: '2026-05-10T03:35:12Z'
url: 'https://github.com/garrytan/gbrain/issues/243'
---
# initSchema() runs SCHEMA_SQL before migrations; schema-embedded forward-references v0.13 columns, breaking all upgrades

**State**: closed | **Labels**: none
**Author**: tomatkins | **Comments**: 2

## Summary

`src/core/schema-embedded.ts` has v0.13 columns (`link_source`, `origin_page_id`, `origin_field`) and their indexes/unique-constraints baked into the fresh-install schema. `postgres-engine.ts:initSchema()` runs `SCHEMA_SQL` before `runMigrations()`. On any upgrade from pre-v0.13, init aborts before migrations 11-13 fire.

**Repro:** existing v0.12.x install, `git pull && bun install && gbrain init --migrate-only` → `column "link_source" does not exist`.

**What's happening:** for upgrades, `CREATE TABLE IF NOT EXISTS links (…)` is a no-op (table exists without new columns). Then `CREATE INDEX IF NOT EXISTS idx_links_source ON links(link_source)` errors. Throws out of SCHEMA_SQL. `runMigrations()` never runs.

**Manual workaround:** pre-apply migration 11's ALTER TABLEs via psql, then `init --migrate-only`.

**Suggested fixes** (any one):

1. **Reorder `initSchema`**: migrations first, then SCHEMA_SQL. Cleanest; protects against same class of bug in future v0.14+ releases.
2. Drop forward-referencing DDL from `schema-embedded.ts`; let migrations own column + index creation (fresh installs run migration chain anyway since migrations are idempotent).
3. Gate v0.13 index/constraint creation in SCHEMA_SQL behind `DO $$ BEGIN IF EXISTS (…) THEN … END IF; END $$` column-existence checks.

**Environment:** same repro env as the sibling issue — macOS 25.4.0, Bun 1.3.11, Postgres 17.9 + pgvector 0.8.2, upgrade v0.12.2 → v0.13.1 via `bun link`.

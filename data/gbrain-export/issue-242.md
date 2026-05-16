---
title: >-
  v0.13.0 migration: process.execPath in v0_13_0.ts resolves to bun binary on
  source installs, making orchestrator fake-succeed
type: issue
tags:
  - issue
---
# v0.13.0 migration: process.execPath in v0_13_0.ts resolves to bun binary on source installs, making orchestrator fake-succeed

**State**: closed | **Labels**: none
**Author**: tomatkins | **Comments**: 1

## Summary

`src/commands/migrations/v0_13_0.ts:43` does `const GBRAIN = process.execPath;`. On installs via `git clone + bun link` (the path in `INSTALL_FOR_AGENTS.md`), `process.execPath` is the Bun runtime, not the gbrain CLI. Every `${GBRAIN} …` sub-invocation in the orchestrator misbehaves.

**Repro:** PGLite→Postgres install, upgrade v0.12.2 → v0.13.0+, `gbrain apply-migrations --yes` ends with `error: Script not found "extract"` and `PARTIAL`.

**What's happening:** `${GBRAIN} init --migrate-only` becomes `bun init --migrate-only` → Bun reads it as `bun init` in an existing-project dir → `note: package.json already exists, configuring existing project` → exits 0. Orchestrator records schema phase as "complete" though nothing actually ran. `${GBRAIN} extract links --source db --include-frontmatter` becomes `bun extract …` → Bun looks up `extract` as a package.json script → not found → exit 1 → PARTIAL.

Net effect: migrations 11-13 and the frontmatter backfill never run. `minion_jobs.quiet_hours` stays missing, `gbrain jobs smoke` errors.

**Manual workaround:** apply migration 11's ALTER TABLEs via psql, run `gbrain init --migrate-only`, then `gbrain extract links --source db --include-frontmatter`.

**Suggested fix:** use the existing `resolveGbrainCliPath()` from `src/commands/autopilot.ts`. Grep for other `process.execPath` callsites that assume compiled binary.

**Environment:** git clone + `bun link`, macOS 25.4.0, Bun 1.3.11, Postgres 17.9 + pgvector 0.8.2, upgrade v0.12.2 → v0.13.1.

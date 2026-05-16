---
title: >-
  apply-migrations v0.12.2 Phase A fails on multi-version shared Postgres brain
  — two reproducible failure modes
type: issue
slug: issue-338
createdAt: '2026-04-22T20:13:30Z'
number: 338
state: closed
labels: []
author: ShadowRaptor
assignees: []
comments: 1
created_at: '2026-04-22T20:13:30Z'
closed_at: '2026-05-10T03:34:15Z'
url: 'https://github.com/garrytan/gbrain/issues/338'
---
# apply-migrations v0.12.2 Phase A fails on multi-version shared Postgres brain — two reproducible failure modes

**State**: closed | **Labels**: none
**Author**: ShadowRaptor | **Comments**: 1

# Migration v0.12.2 Phase A fails on shared Postgres brain — two distinct reproducible failure modes

## Environment

- **gbrain version**: `0.16.4` (per `package.json`; binary built from commit `55ca498` — v0.17.0 code shipped, version string not yet bumped)
- **Install**: `bun install -g github:garrytan/gbrain` → `~/.bun/install/global/node_modules/gbrain/`
- **DB engine**: Supabase Postgres 15+ via pooler (`aws-1-us-west-2.pooler.supabase.com:5432`)
- **Topology**: Two machines (MacBook M2 + Mac Mini M4) sharing one brain DB. Shared brain has ~549 pages accumulated across gbrain versions 0.11.x → 0.16.4.

## Summary

Running `gbrain apply-migrations --yes` on both machines reports:

```
Migration v0.12.2 reported status=failed.
```

...with **different** underlying errors on each machine, both occurring during **Phase A (`gbrain init --migrate-only`)** per `src/commands/migrations/v0_12_2.ts:30-41`:

| Machine | gbrain pre-upgrade | Error |
|---|---|---|
| MacBook M2 | `0.14.2` → `0.16.4` | `column "tag" does not exist` |
| Mac Mini M4 | `0.12.0` → `0.16.4` | `column "link_source" does not exist` |

Both runs hit the same v0.12.2 orchestrator. Both brains share the same Supabase DB but were migrated at different times. The `tags.tag` column is defined in `src/schema.sql:92` and `links.link_source` is added by `src/core/migrate.ts:332` — so both referenced columns are supposed to exist in the target schema.

## Reproduction

```bash
# Shared brain already initialized at earlier gbrain version
# (0.11.x or earlier, then 0.12.0)
gbrain apply-migrations --yes
# → v0.12.2 Phase A (gbrain init --migrate-only) fails
```

On a brain DB with pre-existing pages from gbrain 0.11.x or earlier, the v0.12.2 orchestrator's Phase A (the idempotent schema runner in `src/core/migrate.ts`) errors out on a column-reference that depends on prior-migration state.

## Hypothesis

Both errors smell like **transactional rollback within a migration block where idempotent `ALTER TABLE ADD COLUMN IF NOT EXISTS` and a later statement referencing that new column are executed in the same implicit transaction** — if the later statement fails on existing-row state (e.g., the `UPDATE links SET link_source = 'markdown' WHERE link_source IS NULL` at `src/core/migrate.ts:350`, or the `UNIQUE NULLS NOT DISTINCT` constraint at line 356-357 conflicting with pre-existing duplicate markdown rows), the transaction rolls back and the ADD COLUMN is reverted. On retry the column-add still hasn't happened and the post-ADD statements still fail.

The Mac Mini (0.12.0 → 0.16.4) and MacBook (0.14.2 → 0.16.4) hit different points in this sequence because their brain states diverged: the MBP had already applied some post-v0.12 migrations, the Mini had not.

## Diagnostics attempted

- `gbrain doctor` reports brain is healthy at the data layer (547-549 pages, 1822-1824 embedded, 121 links, 63-64 timeline entries); only the migration ledger is incomplete.
- Brain-side MCP writes via `put_page` / `add_tag` / `add_timeline_entry` work correctly.
- `add_link` via MCP fails with `column "link_source" of relation "links" does not exist` — confirming the `links` table is missing the `link_source` column on the shared DB, matching Mac Mini's error. This means version 11 schema (`links_provenance_columns`) never successfully applied despite v0.12.2 orchestrator reporting "relation tags already exists, skipping" NOTICEs.
- `gbrain sync --repo ~/brain` fails with `relation "config" does not exist` — a later migration's table is also missing.

## Downstream impact

- `mcp__gbrain__add_link` calls fail silently in agent workflows (returns error, but non-fatal for put_page itself).
- Later migrations (e.g., v16 `gbrain_cycle_locks` which enables safe multi-machine autopilot per the 0.17.0 CHANGELOG) cannot run because the chain is halted at v0.12.2. We've had to work around this by scheduling cron cycles staggered across absolute clock times (`0 * * * *` vs `30 * * * *`) rather than relying on the DB lock.

## Ask

1. Is the v0.12.2 Phase A expected to be resumable from a partial-state shared brain? If so, is there a diagnostic flag (beyond `--yes`) that would surface which specific statement / row state triggered the rollback?
2. Would a `gbrain apply-migrations --force-phase schema --verbose` flag be reasonable, to let an operator retry just Phase A with per-statement logging?
3. Is there a recommended manual-repair path for brains stuck mid-v0.12.2? (e.g., running `migrate.ts` version 11 statements individually outside a transaction, or pre-deleting rows that would violate the new UNIQUE constraint.)
4. Tangential: `package.json` still reports `0.16.4` even though the v0.17.0 code (`gbrain dream`, `runCycle`, `gbrain_cycle_locks` migration) is on `main` at sha `55ca498`. Intentional, or waiting on a version bump?

Happy to provide `gbrain apply-migrations --yes 2>&1` full output from either machine if useful; the above summarizes the key signals.

Cheers, and thanks for the work on v0.17.0 — the `runCycle` primitive + dual-CLI dream/autopilot split is exactly the shape we need for multi-machine coordination.


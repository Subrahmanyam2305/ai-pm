---
title: >-
  v0.26.6 PGLite upgrade can wedge before v33 when mcp_request_log lacks
  agent_name/params/error_message
type: issue
slug: issue-609
createdAt: '2026-05-04T16:03:44Z'
number: 609
state: closed
labels: []
author: alan-mathison-enigma
assignees: []
comments: 2
created_at: '2026-05-04T16:03:44Z'
closed_at: '2026-05-10T03:34:56Z'
url: 'https://github.com/garrytan/gbrain/issues/609'
---
# v0.26.6 PGLite upgrade can wedge before v33 when mcp_request_log lacks agent_name/params/error_message

**State**: closed | **Labels**: none
**Author**: alan-mathison-enigma | **Comments**: 2

## Summary

Upgrading an older local **PGLite** brain to `v0.26.6` can wedge in `initSchema()` before numbered migrations run.

I hit this on a real local upgrade from `0.22.4` (schema `29`) to `0.26.6`.

The forward-reference bootstrap now handles `pages.deleted_at`, but it does **not** bootstrap the newer `mcp_request_log` columns that the embedded schema/index path now references:

- `agent_name`
- `params`
- `error_message`

That means an older brain can fail during init/schema application before migration `v33` gets a chance to add those columns.

## Repro context

Observed upgrade path:
- old runtime: `0.22.4`
- new runtime: `0.26.6`
- engine: `pglite`
- old schema version: `29`

The pre-upgrade local `mcp_request_log` table had only:
- `id`
- `token_name`
- `operation`
- `latency_ms`
- `status`
- `created_at`

## Failure sequence

After upgrading the checkout to `v0.26.6`:

1. `gbrain doctor --json` failed first on the schema being behind (`29` vs `34`), plus the runtime touching newer shape.
2. `gbrain init --migrate-only` printed:

```text
Pre-v0.21 brain detected, applying forward-reference bootstrap
column "agent_name" does not exist
```

On the same upgrade pass I also saw the earlier `pages.deleted_at` break get resolved by the newer bootstrap, which is good — this report is about the remaining wedge on `mcp_request_log`.

## Why this happens

`src/core/schema-embedded.ts` now defines:
- `mcp_request_log.agent_name`
- `mcp_request_log.params`
- `mcp_request_log.error_message`
- `CREATE INDEX IF NOT EXISTS idx_mcp_log_agent_time ON mcp_request_log(agent_name, created_at DESC)`

Migration `v33` correctly adds those columns.

But `initSchema()` runs the embedded schema before numbered migrations, so an older brain whose `mcp_request_log` predates `v33` can still wedge first unless bootstrap adds the forward-referenced columns.

## Expected behavior

A `0.22.4` / schema-29 PGLite brain should be able to upgrade to `v0.26.6` and run:

```bash
gbrain init --migrate-only
```

without manual DB surgery.

## Actual behavior

Manual intervention was required:

```sql
ALTER TABLE mcp_request_log ADD COLUMN IF NOT EXISTS agent_name TEXT;
ALTER TABLE mcp_request_log ADD COLUMN IF NOT EXISTS params JSONB;
ALTER TABLE mcp_request_log ADD COLUMN IF NOT EXISTS error_message TEXT;
```

After adding those three columns manually, the upgrade completed cleanly:
- schema `29 -> 34`
- `doctor --json` passed connection/schema checks
- normal local refresh/search/get/graph flows worked again

## Proposed fix

Extend `applyForwardReferenceBootstrap()` in both:
- `src/core/pglite-engine.ts`
- `src/core/postgres-engine.ts`

to probe for `mcp_request_log` and bootstrap the forward-referenced columns when the table exists but the newer columns do not.

That is, if `mcp_request_log` exists and any of these are missing:
- `agent_name`
- `params`
- `error_message`

then bootstrap should add them before the embedded schema/index path runs.

Migration `v33` can still own the semantic backfill/index work; bootstrap only needs to prevent the wedge.

## Local validation

I validated this fix locally by:
1. restoring a pre-upgrade `.gbrain` backup from before the `0.26.6` run
2. patching the bootstrap to add the three `mcp_request_log` columns
3. rerunning `gbrain init --migrate-only`
4. confirming the restored backup upgraded cleanly from schema `29` to `34`

## Environment

- repo: `garrytan/gbrain`
- target version: `v0.26.6`
- source install path: local source checkout via Bun runtime wrapper
- engine: `pglite`
- old schema version: `29`

If helpful, I can turn the local fix into a PR-sized patch, but I wanted to report the exact wedge first.

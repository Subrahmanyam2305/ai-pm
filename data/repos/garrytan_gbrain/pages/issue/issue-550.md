---
title: >-
  put_page fails with "no unique or exclusion constraint" — writes broken when
  pages_source_slug_key is missing, doctor doesn't catch it
type: issue
slug: issue-550
createdAt: '2026-05-01T01:07:55Z'
number: 550
state: open
labels: []
author: pkyanam
assignees: []
comments: 0
created_at: '2026-05-01T01:07:55Z'
url: 'https://github.com/garrytan/gbrain/issues/550'
---
# put_page fails with "no unique or exclusion constraint" — writes broken when pages_source_slug_key is missing, doctor doesn't catch it

**State**: open | **Labels**: none
**Author**: pkyanam | **Comments**: 0

**What happened?**

`gbrain put` and `mcp__gbrain__put_page` fail with a cryptic PostgreSQL error:

```
Error: there is no unique or exclusion constraint matching the ON CONFLICT specification
```

All write paths break — the CLI (`gbrain put <slug>`), the MCP server (`put_page` tool), and any cron/automation that writes pages. Reads continue to work normally, so the failure is silent until a write is attempted.

`gbrain doctor` does NOT catch this. The install scored 60/100 ("unhealthy") but gave no indication that writes were completely broken.

**What did you expect?**

`put_page` should succeed regardless of whether the `pages_source_slug_key` constraint was applied by schema.sql or by an external migration. Or at minimum, `gbrain doctor` should detect the missing constraint and flag it as a hard failure.

**Steps to reproduce**

1. Have a GBrain install connected to Supabase Postgres where the `pages` table was created or migrated by a process that uses a different unique constraint naming scheme (e.g., `UNIQUE(brain_id, slug)` instead of `UNIQUE(source_id, slug)`)
2. Run `echo '---\ntype: person\n---\n# Test\n' | gbrain put test-page`
3. Observe: `Error: there is no unique or exclusion constraint matching the ON CONFLICT specification`
4. Run `gbrain doctor --json` — writes are completely broken but doctor does not flag it

**Root cause**

`src/core/postgres-engine.ts` line 306 uses:
```sql
ON CONFLICT (source_id, slug) DO UPDATE SET ...
```

This requires a unique constraint on `(source_id, slug)`. The schema.sql (line 74) defines this as `CONSTRAINT pages_source_slug_key UNIQUE (source_id, slug)`. If that constraint was not applied during `gbrain init` — or was dropped and recreated with a different name by an external migration — the `ON CONFLICT` clause has nothing to match and PostgreSQL throws.

The same pattern exists in `src/core/pglite-engine.ts` line 258.

**Why doctor misses it**

`gbrain doctor` checks: connection, pgvector, RLS, schema version, embedding coverage, graph coverage, integrity samples, JSONB integrity, queue health. None of these verify that the unique constraints expected by the engine's upsert queries actually exist on the `pages` table.

**Fix suggestions**

1. **Short-term:** `gbrain doctor` should verify that `pages_source_slug_key UNIQUE (source_id, slug)` exists and flag its absence as a critical failure (not just a warning)
2. **Defensive:** `putPage` in `postgres-engine.ts` could fall back to a `SELECT`-then-`INSERT`/`UPDATE` pattern when the upsert fails, or run `CREATE UNIQUE INDEX IF NOT EXISTS` before the upsert
3. **Migration hardening:** `gbrain init` and `gbrain migrate` should assert the constraint exists after setup, not just trust that `CREATE TABLE IF NOT EXISTS` created it

**Environment**

- gbrain version: 0.22.6.1
- OS: macOS 15.3 (arm64)
- Bun version: 1.3.8
- Database: Supabase (managed Postgres + pgvector)

<details>
<summary>gbrain doctor --json output</summary>

```json
{"schema_version":2,"status":"unhealthy","health_score":60,"checks":[{"name":"resolver_health","status":"warn","message":"Could not find skills directory"},{"name":"connection","status":"ok","message":"Connected, 732 pages"},{"name":"pgvector","status":"ok","message":"Extension installed"},{"name":"rls","status":"fail","message":"3 table(s) WITHOUT Row Level Security: trigger_rules, trigger_fires, schema_migrations."},{"name":"schema_version","status":"ok","message":"Version 29 (latest: 29)"},{"name":"embeddings","status":"warn","message":"37% coverage, 586 missing."},{"name":"graph_coverage","status":"warn","message":"Entity link coverage 33%, timeline 93%."},{"name":"brain_score","status":"warn","message":"Brain score 66/100"},{"name":"integrity","status":"ok"},{"name":"jsonb_integrity","status":"ok"},{"name":"markdown_body_completeness","status":"ok"},{"name":"frontmatter_integrity","status":"ok"},{"name":"queue_health","status":"ok"}]}
```
</details>


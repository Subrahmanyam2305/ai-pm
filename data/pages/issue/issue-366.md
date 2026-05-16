---
title: >-
  Upgrade v0.13.x → v0.18.1 fails on existing Postgres brains: initSchema() runs
  SCHEMA_SQL before migrations add source_id / page_id
type: issue
slug: issue-366
createdAt: '2026-04-23T16:04:52Z'
number: 366
state: closed
labels: []
author: ethanbeard
assignees: []
comments: 0
created_at: '2026-04-23T16:04:52Z'
closed_at: '2026-04-28T09:16:24Z'
url: 'https://github.com/garrytan/gbrain/issues/366'
---
# Upgrade v0.13.x → v0.18.1 fails on existing Postgres brains: initSchema() runs SCHEMA_SQL before migrations add source_id / page_id

**State**: closed | **Labels**: none
**Author**: ethanbeard | **Comments**: 0

**What happened?**

Upgrading a pre-v0.18 Postgres brain to v0.18.1 fails. `gbrain apply-migrations --yes` errors with `column "source_id" does not exist` during the v0.12.2 orchestrator's Phase A (`gbrain init --migrate-only`), and the migration chain halts. The ledger records `status: "partial"` on v0.12.2 and retries loop on the same error.

Two root causes, both in the new-to-existing-brain upgrade path:

1. **Schema DDL runs before migrations.** `PostgresEngine.initSchema()` in `src/core/postgres-engine.ts:72` runs `SCHEMA_SQL` (from `src/core/schema-embedded.ts`) before calling `runMigrations(this)`. `SCHEMA_SQL` contains these lines:
   - Line 78: `CREATE INDEX IF NOT EXISTS idx_pages_source_id ON pages(source_id);`
   - Line ~283: `CREATE INDEX IF NOT EXISTS idx_files_page_id ON files(page_id);`
   - Line 284: `CREATE INDEX IF NOT EXISTS idx_files_source_id ON files(source_id);`

   On an existing pre-v0.18 `pages`/`files` table, the `CREATE TABLE IF NOT EXISTS` preceding these indexes is a no-op — but the `CREATE INDEX IF NOT EXISTS` statements then reference `source_id` / `page_id` columns that only get added by migrations v21 (`pages_source_id_composite_unique`) and v23 (`files_source_id_page_id_ledger`). The index DDL errors out, aborting `initSchema()` before `runMigrations()` runs.

2. **Migration v21 can't drop the legacy `pages_slug_key` constraint.** Even after Bug 1 is worked around, v21's `ALTER TABLE pages DROP CONSTRAINT IF EXISTS pages_slug_key` fails:

   ```
   ERROR: 2BP01: cannot drop constraint pages_slug_key on table pages because other objects depend on it
   DETAIL: constraint files_page_slug_fkey on table files depends on index pages_slug_key
   ```

   In pre-v0.18 schemas, `files.page_slug` was declared with `REFERENCES pages(slug) ON UPDATE CASCADE ON DELETE SET NULL`. That FK implicitly depends on the unique index backing `pages_slug_key`. The current `schema-embedded.ts` intentionally omits the FK on `files.page_slug` — but no migration drops the legacy constraint on existing brains.

**What did you expect?**

`gbrain apply-migrations --yes` walks the full 0.11.0 → 0.18.1 chain cleanly. `schema_version` advances to 24. All orchestrators land `status: "complete"` in `~/.gbrain/migrations/completed.jsonl`. `gbrain doctor` reports green on RLS + schema_version post-upgrade.

**Steps to reproduce**

1. Initialize a Postgres-backed brain on gbrain v0.13.x (any version where `files.page_slug` still has the `files_page_slug_fkey` FK and `pages` doesn't have `source_id`). Get to `schema_version: 13`.
2. Git pull `~/gbrain` to v0.18.1 head (commit `2751581`), run `bun install`, confirm `gbrain --version` → `0.18.1`.
3. Run `gbrain apply-migrations --yes`.

Observed: halts on `column "source_id" does not exist`. Ledger shows `status: "partial"` on v0.12.2. Re-running produces the same partial.

**Environment**

- gbrain version: `0.18.1` (commit `2751581`)
- OS: macOS 15.6.1 (Darwin arm64)
- Bun version: `1.3.11`
- Database: Supabase (Pro, `us-east-1`, session pooler)

**`gbrain doctor --json` output**

> Note: this is the state AFTER applying the SQL workaround below and completing the migration chain. During the failure, `schema_version` was `13`, `minions_migration` reported `FAIL` with "MINIONS HALF-INSTALLED (partial migration: 0.12.2)", and `rls` reported `FAIL` on 6 tables. I didn't capture the JSON at that exact state — happy to reproduce and send if useful.

```json
{
  "schema_version": 2,
  "status": "warnings",
  "health_score": 85,
  "checks": [
    {
      "name": "resolver_health",
      "status": "warn",
      "message": "2 issue(s): 0 error(s), 2 warning(s)",
      "issues": [
        {
          "type": "mece_overlap",
          "skill": "maintain, citation-fixer",
          "action": "Add disambiguation rule in RESOLVER.md or narrow triggers in one skill's frontmatter"
        },
        {
          "type": "dry_violation",
          "skill": "enrich",
          "action": "Replace inlined rules with a reference to one of: conventions/quality.md, _brain-filing-rules.md"
        }
      ]
    },
    { "name": "skill_conformance", "status": "ok", "message": "28/28 skills pass" },
    { "name": "connection", "status": "ok", "message": "Connected, 16 pages" },
    { "name": "pgvector", "status": "ok", "message": "Extension installed" },
    { "name": "rls", "status": "ok", "message": "RLS enabled on 23/23 public tables" },
    { "name": "schema_version", "status": "ok", "message": "Version 24 (latest: 24)" },
    { "name": "embeddings", "status": "ok", "message": "100% coverage, 0 missing" },
    { "name": "graph_coverage", "status": "warn", "message": "Entity link coverage 0%, timeline 29%. Run: gbrain link-extract && gbrain timeline-extract" },
    { "name": "brain_score", "status": "warn", "message": "Brain score 47/100 (embed 35/35, links 0/25, timeline 2/15, orphans 0/15, dead-links 10/10)" },
    { "name": "integrity", "status": "ok", "message": "Sampled 0 pages; no bare-tweet phrases or external links." },
    { "name": "jsonb_integrity", "status": "ok", "message": "All JSONB columns store objects/arrays" },
    { "name": "markdown_body_completeness", "status": "ok", "message": "No truncated bodies detected" }
  ]
}
```

---

## Suggested fixes (pick any or combine)

**Option A — Re-order `initSchema()` so migrations run before SCHEMA_SQL.** Cleanest structural fix. Requires `runMigrations` to no-op on a truly empty DB (which it already does — the chain's `IF NOT EXISTS` guards handle it, and fresh installs then get `SCHEMA_SQL` on the second pass).

```typescript
// src/core/postgres-engine.ts
async initSchema(): Promise<void> {
  const conn = this.sql;
  await conn`SELECT pg_advisory_lock(42)`;
  try {
    const { applied } = await runMigrations(this);  // first
    await conn.unsafe(SCHEMA_SQL);                  // second
    if (applied > 0) console.log(`  ${applied} migration(s) applied`);
  } finally {
    await conn`SELECT pg_advisory_unlock(42)`;
  }
}
```

**Option B — Move post-v0.18 index DDL out of SCHEMA_SQL into v21/v23.** Smaller diff. v21 already creates `idx_pages_source_id` inside its SQL; v23 already creates `idx_files_source_id` + `idx_files_page_id`. Removing the duplicates from `schema-embedded.ts` is a one-line-delete each:

```diff
- CREATE INDEX IF NOT EXISTS idx_pages_source_id ON pages(source_id);
- CREATE INDEX IF NOT EXISTS idx_files_page_id ON files(page_id);
- CREATE INDEX IF NOT EXISTS idx_files_source_id ON files(source_id);
```

**Option C — Add a migration that drops `files_page_slug_fkey`.** Required regardless for Bug 2. Can go at the top of v21, or as a new standalone step before v21:

```sql
ALTER TABLE files DROP CONSTRAINT IF EXISTS files_page_slug_fkey;
```

Safe because the new schema in `schema-embedded.ts` intentionally omits this FK, v23 adds the replacement `files.page_id REFERENCES pages(id) ON DELETE SET NULL` and backfills it, and the legacy `page_slug` column remains (per v23's "kept for backward compat until a later release" note).

---

## Workaround we used

Applied via Supabase SQL editor before re-running `gbrain apply-migrations --yes`:

```sql
-- Drop legacy FK that blocks v21's pages_slug_key drop
ALTER TABLE files DROP CONSTRAINT IF EXISTS files_page_slug_fkey;

-- Pre-apply v20 (sources table + default seed)
CREATE TABLE IF NOT EXISTS sources (
  id            TEXT PRIMARY KEY,
  name          TEXT NOT NULL UNIQUE,
  local_path    TEXT,
  last_commit   TEXT,
  last_sync_at  TIMESTAMPTZ,
  config        JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
INSERT INTO sources (id, name, config)
  VALUES ('default', 'default', '{"federated": true}'::jsonb)
  ON CONFLICT (id) DO NOTHING;

-- Pre-apply v21 (pages.source_id + composite UNIQUE)
ALTER TABLE pages ADD COLUMN IF NOT EXISTS source_id TEXT
  NOT NULL DEFAULT 'default' REFERENCES sources(id) ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS idx_pages_source_id ON pages(source_id);
ALTER TABLE pages DROP CONSTRAINT IF EXISTS pages_slug_key;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_source_slug_key') THEN
    ALTER TABLE pages ADD CONSTRAINT pages_source_slug_key UNIQUE (source_id, slug);
  END IF;
END $$;

-- Pre-apply v23 (files.source_id + page_id)
ALTER TABLE files ADD COLUMN IF NOT EXISTS source_id TEXT
  NOT NULL DEFAULT 'default' REFERENCES sources(id) ON DELETE CASCADE;
CREATE INDEX IF NOT EXISTS idx_files_source_id ON files(source_id);
ALTER TABLE files ADD COLUMN IF NOT EXISTS page_id INTEGER
  REFERENCES pages(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS idx_files_page_id ON files(page_id);
UPDATE files f SET page_id = p.id
  FROM pages p
  WHERE f.page_slug = p.slug AND p.source_id = 'default' AND f.page_id IS NULL;
```

Then:

```bash
gbrain apply-migrations --yes
gbrain apply-migrations --force-retry 0.12.2 --yes  # clears the wedged partial
gbrain apply-migrations --yes
gbrain doctor  # schema_version=24, RLS 23/23, all green
```

## Notes for Garry's agent

- The failure is silent-partial — ledger records `status: "partial"` repeatedly with the same error, no surfacing that schema DDL in `initSchema()` is the actual blocker vs. the v0.12.2 orchestrator itself.
- Error message `column "source_id" does not exist` doesn't name the offending statement or file, so diagnosis requires reading gbrain source.
- Triggers for repro:
  - `pages` exists without `source_id` (pre-v0.18 schema)
  - `files` exists with `page_slug REFERENCES pages(slug)` FK (`files_page_slug_fkey`) still live
  - `sources` table does not exist
  - `gbrain_config.version` ≤ 13

Happy to test a candidate patch against a fresh PGLite repro or supply sanitized migration ledger if useful.


---
title: >-
  [Bug] Multi-source isolation incomplete: put_page and import ignore
  resolveSourceId
type: issue
slug: issue-428
createdAt: '2026-04-25T21:12:13Z'
number: 428
state: closed
labels:
  - bug
author: Sihui
assignees: []
comments: 2
created_at: '2026-04-25T21:12:13Z'
closed_at: '2026-05-10T03:35:41Z'
url: 'https://github.com/garrytan/gbrain/issues/428'
---
# [Bug] Multi-source isolation incomplete: put_page and import ignore resolveSourceId

**State**: closed | **Labels**: bug
**Author**: Sihui | **Comments**: 2

**What happened?**

The v0.18.0 multi-source feature is half-shipped. `resolveSourceId` (in `src/core/source-resolver.ts`) is the documented mechanism for routing writes to the right source via the priority order: `--source` flag > `GBRAIN_SOURCE` env > `.gbrain-source` dotfile > registered source by `local_path` > brain default > literal `'default'`.

But that helper is only called from `src/commands/sync.ts`. It is NOT called from:
- `src/core/operations.ts` (handler for `put_page`, used by `gbrain put` CLI and `mcp__gbrain__put_page`)
- `src/commands/import.ts` (used by `gbrain import <dir>`)
- The MCP path generally

As a result, every write outside `gbrain sync` lands in the literal `default` source regardless of:
- An attached `.gbrain-source` dotfile in the project
- The user setting `gbrain sources default <id>`
- A registered source whose `local_path` covers the working directory

The smoking gun is in `src/core/pglite-engine.ts:132-136`:

```typescript
// v0.18.0 Step 2: source_id relies on the schema DEFAULT 'default' so
// existing callers still target the default source without threading
// a parameter. ON CONFLICT target becomes (source_id, slug) since the
// global UNIQUE(slug) was dropped in migration v17. Step 5+ will
// surface an explicit sourceId param on putPage for multi-source sync.
```

So Step 5+ is acknowledged future work, but the docs and tooling already act as if it's done.

**What did you expect?**

Per the documented priority order in `source-resolver.ts:1-14` and the `multi-source-brains.md` guide, the dotfile and `sources default` mechanisms should work for all writes — `put_page`, `import`, and any other engine write path — not only for `sync`.

When a user attaches a source via `.gbrain-source` (or sets a brain-level default), every subsequent write should route to that source. Today only `gbrain sync` honors the resolution; everything else silently lands in `default`.

**Steps to reproduce**

1. `gbrain sources add hb --path "$PWD" --no-federated`
2. `gbrain sources attach hb` (writes `.gbrain-source`)
3. `gbrain sources default hb` (sets brain-level default)
4. Write a page via the natural API:

   ```bash
   echo '---' > /tmp/test.md
   echo 'title: source isolation test' >> /tmp/test.md
   echo 'type: concept' >> /tmp/test.md
   echo '---' >> /tmp/test.md
   echo 'Body content here.' >> /tmp/test.md

   gbrain put concepts/source-isolation-test --content "$(cat /tmp/test.md)"
   ```

5. `gbrain sources list`

   Expected: `hb=1, default=0`
   Actual: `hb=0, default=1`

**Environment**

- gbrain version: `0.20.4`
- OS: macOS 26.3 (arm64)
- Bun version: `1.3.13`
- Database: self-hosted Postgres (postgresql@17 via Homebrew, port 5433, pgvector 0.8.2). Also reproduced on PGLite — the bug lives at the operations layer, not the engine layer.

**`gbrain doctor --json` output**

```json
{
  "schema_version": 2,
  "status": "warnings",
  "health_score": 85,
  "checks": [
    {
      "name": "resolver_health",
      "status": "warn",
      "message": "7 issue(s): 0 error(s), 7 warning(s)",
      "issues": [
        {"type": "mece_overlap", "skill": "maintain, citation-fixer"},
        {"type": "dry_violation", "skill": "enrich"},
        {"type": "routing_miss", "skill": "citation-fixer"},
        {"type": "routing_miss", "skill": "citation-fixer"},
        {"type": "routing_miss", "skill": "query"},
        {"type": "routing_miss", "skill": "query"},
        {"type": "routing_miss", "skill": "query"}
      ]
    },
    {"name": "skill_conformance", "status": "ok", "message": "29/29 skills pass"},
    {"name": "connection", "status": "ok", "message": "Connected, 522 pages"},
    {"name": "pgvector", "status": "ok", "message": "Extension installed"},
    {"name": "rls", "status": "ok", "message": "RLS enabled on 23/23 public tables"},
    {"name": "schema_version", "status": "ok", "message": "Version 24 (latest: 24)"},
    {"name": "embeddings", "status": "ok", "message": "100% coverage, 3 missing"},
    {"name": "graph_coverage", "status": "warn", "message": "Entity link coverage 0%, timeline 0%. Run: gbrain link-extract && gbrain timeline-extract"},
    {"name": "brain_score", "status": "warn", "message": "Brain score 49/100 (embed 35/35, links 4/25, timeline 0/15, orphans 0/15, dead-links 10/10)"},
    {"name": "integrity", "status": "ok", "message": "Sampled 500 pages; 2 external link(s) (no bare tweets)."},
    {"name": "jsonb_integrity", "status": "ok", "message": "All JSONB columns store objects/arrays"},
    {"name": "markdown_body_completeness", "status": "ok", "message": "No truncated bodies detected"},
    {"name": "queue_health", "status": "ok", "message": "No stalled-forever jobs; no queue over depth 10."}
  ]
}
```

---

**Additional notes**

**Why this matters:** for users running multi-source brains (the documented use case in `multi-source-brains.md`), the isolation guarantee is silently broken for every write that doesn't go through `sync`. They think they have isolation; they don't. When they later add a second source (e.g., `personal` to keep separate from `business`), they discover all their existing content is in `default` and federated.

**Proposed fix:** complete v0.18.0 Step 5+:

1. **Engine layer** (`pglite-engine.ts`, `postgres-engine.ts`): add optional `sourceId` parameter to `putPage`. When passed, include in the INSERT statement; otherwise rely on the schema DEFAULT (current behavior).
2. **Operations layer** (`operations.ts` `put_page` handler): call `resolveSourceId(engine, params.sourceId)` and pass the result to `engine.putPage`.
3. **Import layer** (`commands/import.ts`): same — resolve source once at the start of the import run, pass through to each `engine.putPage` call.
4. **Other write paths**: same treatment for `add_link`, `add_timeline_entry`, `delete_page`, etc. — each needs `(slug, source_id)` composite-key awareness.
5. **Tests**: extend `test/multi-source-integration.test.ts` to exercise the dotfile / `sources default` paths through `put`/`import`, not just `sync`.

**Workaround in use:** always writing brain content as markdown to a `--repo` dir, never via direct `put`. Letting the 15-min `gbrain sync` cron pick up changes (it respects source). Accepting that ad-hoc CLI / MCP writes silently land in default. Fragile because other agents on the same machine doing `gbrain import` will dump into default, and the MCP `put_page` tool is the natural write path for AI agents.

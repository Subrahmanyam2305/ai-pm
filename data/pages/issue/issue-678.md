---
title: Support full autopilot/minions/sync-watch features on local PGLite installs
type: issue
slug: issue-678
createdAt: '2026-05-06T15:12:01Z'
number: 678
state: open
labels: []
author: thecolormaroun
assignees: []
comments: 0
created_at: '2026-05-06T15:12:01Z'
url: 'https://github.com/garrytan/gbrain/issues/678'
---
# Support full autopilot/minions/sync-watch features on local PGLite installs

**State**: open | **Labels**: none
**Author**: thecolormaroun | **Comments**: 0

## Feature Request

Please make the full gbrain feature set usable on a local PGLite install, without requiring users to migrate to Supabase/Postgres for always-on behavior.

Today PGLite is the excellent zero-config default, but several of the most compelling gbrain features appear to become second-class or awkward locally:

- `gbrain autopilot --install`
- `gbrain sync --watch`
- native always-on autopilot
- minions / background jobs
- dream-cycle automation while an MCP server is live

The practical guidance ends up being: local PGLite is great for getting started, but true always-on native autopilot/minions wants Postgres/Supabase. That makes sense architecturally today, but it weakens the local-first story.

## Desired Outcome

A local user should be able to run a fully capable local gbrain with:

1. a live MCP server,
2. continuous or scheduled sync/watch,
3. autopilot/dream-cycle automation,
4. background job/minion-style orchestration where possible,
5. embeddings and extraction,
6. no required cloud database.

In other words: the local install should be able to use the “full power” path, even if the implementation has different concurrency semantics than Postgres.

## Possible Design Directions

Some possible approaches:

- Make `gbrain serve` the single local owner and let it run scheduled maintenance internally.
- Expose local maintenance operations through MCP, so the already-running server performs autopilot/dream/embed/extract jobs.
- Add a PGLite local daemon mode that owns the DB and serves both MCP and maintenance from one process.
- Implement a local job queue mode for PGLite that runs inline/cooperatively inside the owning process rather than requiring a separate worker daemon.
- Make `sync --watch` register with the owner process instead of opening a second competing PGLite process.
- Add a local-first `gbrain install-local-agent` or similar that wires MCP + watch + dream + embeddings together safely on macOS/Linux.

## Why This Matters

For personal AI / local agent setups, PGLite is the natural first choice: no cloud account, no database admin, no monthly cost, and good privacy ergonomics. But the value proposition of gbrain is not just storage; it is that the brain compounds automatically.

If local users need Postgres/Supabase to get first-class always-on autopilot/minions/watch, then the most exciting parts of gbrain are harder to trial locally. A PGLite-native “full power” mode would make gbrain feel complete from day one, and users could still migrate to Supabase later for multi-machine or production scale.

Related: #677 covers the concrete single-owner conflict between `gbrain serve` and maintenance commands. This issue is the broader product request: make the full feature set available and ergonomic on local PGLite installs.

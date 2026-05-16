---
title: Per-OAuth-client source scoping for multi-agent isolation
type: issue
slug: issue-960
createdAt: '2026-05-13T12:39:15Z'
number: 960
state: open
labels:
  - enhancement
author: Walliiee
assignees: []
comments: 0
created_at: '2026-05-13T12:39:15Z'
url: 'https://github.com/garrytan/gbrain/issues/960'
---
# Per-OAuth-client source scoping for multi-agent isolation

**State**: open | **Labels**: enhancement
**Author**: Walliiee | **Comments**: 0

## Context

Running gbrain 0.32.0 with a multi-source brain (PGLite) serving five OpenClaw agents.
Each agent has a dedicated OAuth client registered via DCR (`openclaw-main`,
`openclaw-lens`, `openclaw-dev`, `openclaw-learn`, `openclaw-jobsearch`). What I want:
each agent's queries scoped to a specific source by default — one source is federated
(shared research layer) and the rest are isolated per agent.

## What I noticed

The plumbing for this already exists, but the last mile isn't connected:

1. `src/commands/serve-http.ts:929` reads `(authInfo as AuthInfo & { sourceId?: string }).sourceId`
   and threads it through `ctx.sourceId` to every operation. The cast is forward-looking —
   the field is never populated anywhere in the codebase.

2. `OperationContext.sourceId` is plumbed through ~20 call sites in `operations.ts` (search
   the file for `// v0.31.8 (D7/D20): thread ctx.sourceId` comments). Reads, writes, deletes,
   links — all scope-aware.

3. `sources.config.federated` is a JSONB key that determines what `gbrain sources list`
   prints, but `buildVisibilityClause(p, s)` in `src/core/search/sql-ranking.ts:128` only
   emits `AND p.deleted_at IS NULL AND NOT s.archived`. It doesn't reference
   `s.config->>'federated'`. So `searchKeyword` and `searchVector` return matches from
   every non-archived source regardless of the federated flag.

Net result: the `federated`/`isolated` distinction shown by the CLI is metadata-only.
For real per-agent isolation, callers have to rely on convention/prompting — there's no
enforcement.

## Proposed fix

### Part A — Populate `authInfo.sourceId` from a new `oauth_clients.source_id` column

```sql
-- Migration:
ALTER TABLE oauth_clients
  ADD COLUMN source_id TEXT REFERENCES sources(id) ON DELETE SET NULL;
```

CLI:
```bash
gbrain auth register-client lens-client \
  --grant-types client_credentials \
  --scopes "read write" \
  --source lens          # NEW
```

`verifyAccessToken` JOINs `oauth_clients.source_id` and surfaces it on AuthInfo (~6 lines).

### Part B — Make `buildVisibilityClause` honor it

```ts
export function buildVisibilityClause(
  pageAlias: string,
  sourceAlias: string,
  scopeSourceId?: string,
): string {
  const base = `AND ${pageAlias}.deleted_at IS NULL AND NOT ${sourceAlias}.archived`;
  if (!scopeSourceId) return base;
  // Sanitize scopeSourceId via parameterized binding at caller. See sql-ranking
  // injection notes (codex pass-1 #5).
  return `${base} AND (${sourceAlias}.id = $scopeSourceId
    OR (${sourceAlias}.config->>'federated')::boolean = true)`;
}
```

Threaded into `searchKeyword` / `searchVector` / `searchKeywordChunks` from the
existing `ctx.sourceId` carrier.

### Behavior

- OAuth client with `source_id = 'lens'`: sees `lens` (own) + every `federated: true` source
  (shared research layer). Cannot see other isolated sources.
- OAuth client with `source_id = NULL` (admin / unspecified): current behavior (everything
  non-archived).
- Stdio MCP callers: unchanged (no auth path, `ctx.sourceId` stays undefined).

## Why this matters

For multi-agent deployments where each agent has its own client identity:

- **Audit**: the admin dashboard's request log already shows `clientName`. With per-client
  scoping, you can see "lens-client read 47 pages in `lens` source today" instead of every
  call appearing as the same shared identity.
- **Data isolation**: agent A's queries can't accidentally surface agent B's private notes.
  Today's mitigation is convention via agent prompts; that breaks down at scale.
- **Federation stays useful**: marking one source as federated means it remains discoverable
  to every client, while everything else partitions cleanly.

## Open questions

1. Should the federation filter cascade across multiple federated sources, or do we keep
   it to "own source + first federated source"? My read: anything `federated: true` is
   fair game — matches the existing `gbrain sources list` semantics.
2. Should `sources_admin` scope override the source filter for ops like `sources_list`?
   I think yes — admins should see the full picture; data ops respect the filter.
3. Migration: should existing `access_tokens` legacy bearer rows (which grandfather to
   `read+write+admin`) also get a nullable `source_id`? My read: yes for parity, NULL
   default keeps backward compat.

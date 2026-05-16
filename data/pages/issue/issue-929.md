---
title: 'bug: embed --stale --source should scope stale chunk queries by source_id'
type: issue
slug: issue-929
createdAt: '2026-05-12T19:55:49Z'
number: 929
state: open
labels: []
author: 100yenadmin
assignees: []
comments: 0
created_at: '2026-05-12T19:55:49Z'
url: 'https://github.com/garrytan/gbrain/issues/929'
---
# bug: embed --stale --source should scope stale chunk queries by source_id

**State**: open | **Labels**: none
**Author**: 100yenadmin | **Comments**: 0

## TL;DR

`gbrain embed --stale --source <id>` should only count, list, read, and write stale chunks for that source. Today the stale fast path accepts `--source` at the CLI level but the SQL stale-count/list queries are global, so multi-source brains can do unnecessary work and same-slug pages can still be routed through the wrong source unless every downstream call is carefully re-scoped.

```mermaid
flowchart TD
  A["multi-source brain"] --> B["default: shared-slug"]
  A --> C["openclaw-support-kb: shared-slug"]
  D["gbrain embed --stale --source openclaw-support-kb"] --> E["count/list stale chunks"]
  E -->|"current: global"| F["sees stale work outside requested source"]
  E -->|"desired: source-scoped"| G["only KB stale chunks"]
  G --> H["getChunks/upsertChunks with source_id=openclaw-support-kb"]
```

## Why This Matters

This is both correctness and cost control:

- **Correctness:** duplicate slugs are valid across sources. Any stale-embed path must treat `(source_id, slug)` as the page identity.
- **Cost:** recurring jobs often want to refresh one source, such as a support KB, without scanning or embedding unrelated user docs.
- **Operator trust:** if a user asks for `--source openclaw-support-kb`, the command should not count or process stale chunks from every source.

## Related Work

This complements existing source-isolation/source-sync issues such as #891 and egress work such as #775. It is narrower than a full sync rewrite: this issue is specifically the stale embedding path.

## Root Cause

`runEmbed()` parses `--source`, but the stale path calls:

```ts
engine.countStaleChunks()
engine.listStaleChunks()
```

without passing a source filter. The engine methods also do not accept source-scoped options yet.

## Acceptance Criteria

- `BrainEngine.countStaleChunks(opts?: { sourceId?: string })` supports optional source scoping.
- `BrainEngine.listStaleChunks(opts?: { sourceId?: string })` supports optional source scoping.
- Postgres and PGLite implementations filter by `pages.source_id` when `sourceId` is provided.
- Image chunks are not treated as stale text embeddings.
- `embed --stale --source <id>` passes source scope into stale count/list queries.
- Stale rows are grouped by `(source_id, slug)` before `getChunks`/`upsertChunks`.
- Tests prove duplicate slugs do not fall back to `default` and source-scoped stale queries are actually scoped.

## Agent Implementation Notes

Recommended small patch shape:

- update the `BrainEngine` interface method signatures
- update `PostgresEngine.countStaleChunks/listStaleChunks`
- update `PGLiteEngine.countStaleChunks/listStaleChunks`
- update `src/commands/embed.ts` so `embedAllStale()` receives and forwards `sourceId`
- add one focused test file that mocks `embedBatch` and asserts `getChunks`/`upsertChunks` receive the stale row's `source_id`

Do not broaden this PR into all source-isolation fixes. Keep it to stale embedding behavior.


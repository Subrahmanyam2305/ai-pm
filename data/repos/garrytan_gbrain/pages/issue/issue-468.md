---
title: '[NaN] score prefix in `gbrain query` output (v0.10.1, Postgres engine)'
type: issue
slug: issue-468
createdAt: '2026-04-27T07:59:49Z'
number: 468
state: open
labels: []
author: kenyonslaneytom-collab
assignees: []
comments: 0
created_at: '2026-04-27T07:59:49Z'
url: 'https://github.com/garrytan/gbrain/issues/468'
---
# [NaN] score prefix in `gbrain query` output (v0.10.1, Postgres engine)

**State**: open | **Labels**: none
**Author**: kenyonslaneytom-collab | **Comments**: 0

## Repro

Fresh install on macOS, `gbrain` v0.10.1, Postgres engine pointing at a Supabase project (Postgres 17.6, pgvector 0.8.0, pg_trgm 1.6).

Vault: 7 markdown pages, 10 chunks, all embedded with `text-embedding-3-large`.

```
$ gbrain query "folder conventions"
[NaN] claude -- # helm-vault — rulebook
[NaN] claude -- ## 1. Folder conventions
[NaN] index -- # helm-vault index
[NaN] log -- # log
[NaN] memory/memory -- # vault memory index
```

Every result line gets `[NaN]` as the score prefix. Ranking order itself looks correct (the `claude` chunks containing the matching content rank above unrelated pages), so this looks like a display / scoring-pipeline bug rather than a retrieval bug.

Reproduces with both literal-token and concept-style queries, and with `--no-expand`.

## Where it surfaces

`src/cli.ts:174`:

```ts
return results.map(r =>
  `[${r.score?.toFixed(4) || '?'}] ${r.slug} -- ${r.chunk_text?.slice(0, 100) || ''}${r.stale ? ' (stale)' : ''}`,
).join('\n') + '\n';
```

The formatter has an operator-precedence trap: when `r.score` is `NaN`, `NaN.toFixed(4)` returns the string `"NaN"`, which is truthy, so the `|| '?'` fallback never fires. Easy fix:

```ts
const s = Number.isFinite(r.score) ? r.score.toFixed(4) : '?';
return `[${s}] ${r.slug} -- ${r.chunk_text?.slice(0, 100) || ''}${r.stale ? ' (stale)' : ''}`;
```

That's the cosmetic patch. But the real question is **why the score is `NaN` to begin with** — that's almost certainly upstream in `src/core/search/` (RRF + multi-query expansion + dedup). Likely candidate: division by zero in the RRF normalizer when one of the source rankings is empty, or NaN propagation through the compiled-truth boost on a small corpus.

## Environment

- gbrain `0.10.1`
- bun `1.3.10`, node `22.22.0`
- macOS (Darwin arm64)
- Engine: Postgres on Supabase (transaction pooler, port 5432)
- 7 pages / 10 chunks / 100% embedded
- Schema version 4

## Doctor output

```
[OK] connection: Connected, 7 pages
[OK] pgvector: Extension installed
[OK] rls: RLS enabled on all tables
[OK] schema_version: Version 4 (latest: 4)
[OK] link_integrity: No dead links
```

Happy to test a fix against this Supabase install if useful.

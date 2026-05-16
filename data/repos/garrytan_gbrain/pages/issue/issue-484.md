---
title: Chunks end up with embedded_at set but embedding NULL after page text changes
type: issue
slug: issue-484
createdAt: '2026-04-28T02:48:35Z'
number: 484
state: closed
labels: []
author: durang
assignees: []
comments: 1
created_at: '2026-04-28T02:48:35Z'
closed_at: '2026-04-28T02:52:05Z'
url: 'https://github.com/garrytan/gbrain/issues/484'
---
# Chunks end up with embedded_at set but embedding NULL after page text changes

**State**: closed | **Labels**: none
**Author**: durang | **Comments**: 1

## Summary

`upsertChunks` invalidates the `embedding` column when chunk text changes, but does **not** invalidate `embedded_at`. The result is rows with `embedded_at IS NOT NULL AND embedding IS NULL`, which `gbrain embed --stale` permanently skips because its staleness filter is `!c.embedded_at`.

## Reproduction

1. `put_page` on an existing page with new content (chunks change).
2. Internally, `upsertChunks` is called with `embedding: undefined` for all chunks (embedding happens later, in a separate pass).
3. Run `gbrain embed --stale` — affected chunks are not re-embedded because their `embedded_at` is still set.
4. Hybrid/vector search degrades silently for those pages.

In one production brain (Supabase, ~1.9k pages, 6.6k chunks), this leaked **197 chunks across 39 pages** between 2026-04-24 and 2026-04-27. 22 of those pages had *only* stuck chunks — zero vector recall on them.

## Root cause

[`src/core/postgres-engine.ts:581-584`](src/core/postgres-engine.ts#L581-L584) and the mirror in [`src/core/pglite-engine.ts:499-502`](src/core/pglite-engine.ts#L499-L502):

```sql
embedding = CASE
  WHEN EXCLUDED.chunk_text != content_chunks.chunk_text
    THEN EXCLUDED.embedding                    -- can be NULL when re-chunking before re-embed
  ELSE COALESCE(EXCLUDED.embedding, content_chunks.embedding)
END,
embedded_at = COALESCE(EXCLUDED.embedded_at, content_chunks.embedded_at),  -- always preserves old timestamp
```

When `chunk_text` changes:
- `embedding` is overwritten with `EXCLUDED.embedding` (NULL if undefined was passed).
- `embedded_at` is preserved by COALESCE because `EXCLUDED.embedded_at` is also NULL in the no-embedding code path.

The two columns drift out of sync. `embed --stale`'s contract (`!embedded_at` ⇒ needs embedding) is broken.

## Proposed fix

Tie `embedded_at` to the same condition that nullifies `embedding`:

```sql
embedded_at = CASE
  WHEN EXCLUDED.chunk_text != content_chunks.chunk_text
    THEN EXCLUDED.embedded_at                  -- NULL ⇒ chunk is now stale, --stale will pick it up
  ELSE COALESCE(EXCLUDED.embedded_at, content_chunks.embedded_at)
END,
```

This preserves both invariants:
- Unchanged chunks keep their existing embedding *and* timestamp.
- Changed chunks get fresh embedding *and* fresh (or NULL) timestamp atomically.

Apply the same change to `pglite-engine.ts`.

## Detection / one-time repair

Existing brains with affected rows can be detected and unstuck:

```sql
SELECT COUNT(*) FROM content_chunks WHERE embedding IS NULL AND embedded_at IS NOT NULL;

UPDATE content_chunks SET embedded_at = NULL
  WHERE embedding IS NULL AND embedded_at IS NOT NULL;
```

After the UPDATE, `gbrain embed --stale` re-embeds normally. I ran this on the 197-chunk brain and it recovered to 100 % coverage in one pass.

A `gbrain doctor` check that flags the inconsistency would catch future regressions early.

## Tests

The unit suite around `upsertChunks` and the E2E `engine-parity.test.ts` would be the natural homes for a regression. Suggested case: upsert a page with embeddings, upsert again with new `chunk_text` and `embedding: undefined`, assert that both `embedding IS NULL` *and* `embedded_at IS NULL` after the second upsert.

---

Happy to send a PR against my fork if useful — just wanted to file the issue first so the fix shape can be discussed.

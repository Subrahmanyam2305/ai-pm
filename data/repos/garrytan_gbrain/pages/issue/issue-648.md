---
title: >-
  fix(chunker): CJK-aware recursive prose chunker (current breaks on no-space
  CJK paragraphs, produces chunks > 8192 tokens)
type: issue
slug: issue-648
createdAt: '2026-05-05T14:16:17Z'
number: 648
state: open
labels: []
author: chengzehsu
assignees: []
comments: 1
created_at: '2026-05-05T14:16:17Z'
url: 'https://github.com/garrytan/gbrain/issues/648'
---
# fix(chunker): CJK-aware recursive prose chunker (current breaks on no-space CJK paragraphs, produces chunks > 8192 tokens)

**State**: open | **Labels**: none
**Author**: chengzehsu | **Comments**: 1

## Bug

`src/core/chunkers/recursive.ts` `countWords()` returns `(text.match(/\S+/g) || []).length`. For CJK paragraphs that lack whitespace (Chinese / Japanese / Korean prose), this counts the entire paragraph as **1 "word"**.

With `chunkSize=300`, a 5000-character Chinese page returns `1 word ≤ 300`, so `chunkText` returns the entire content as ONE chunk. That single chunk then goes to OpenAI embeddings which hard-rejects input > 8192 tokens.

**Result in our brain**: 158 pages have chunks created with `embedding = NULL` — vector search misses them entirely, BM25 still works.

The same repo already has CJK-aware word counting in `src/core/search/expansion.ts` — proven by tests in `test/search.test.ts` *"CJK word count in expansion > CJK characters are counted individually"*. So the fix mirrors that existing logic.

## Why fixing `countWords` alone is INSUFFICIENT

A third-perspective review (Codex) flagged that just patching word-counting still leaves the chunker broken:

1. Even with CJK-aware word count, the `DELIMITERS` hierarchy is **ASCII-only** (`. `, `! `, `? `, `; `, `: `, `, `). Dense CJK prose has **none** of these — it has `。！？；：，、` and CJK newline variants. So the chunker correctly detects "too big" but has no boundary to split on.
2. The level-4 fallback `splitOnWhitespace` **also fails** on no-space CJK — same `\S+` regex, same problem.
3. **Critical**: 158 existing affected pages will NOT auto-recover. `importFromContent` short-circuits on unchanged `content_hash` (line 227), and `embed --stale` reuses existing chunks. Need a `PROSE_CHUNKER_VERSION` constant folded into the markdown content_hash so existing pages re-chunk on next sync.

## Proposed 4-piece fix

1. **`countWords()` mirror `expansion.ts:56` logic** — CJK chars count individually
2. **`DELIMITERS` add CJK punctuation** — `。`, `！`, `？`, `；`, `：`, `，`, `、` + newline variants
3. **Replace level-4 `splitOnWhitespace` fallback with script-aware fallback** — whitespace-words for spaced languages, character-/codepoint-slicing for CJK / no-space text
4. **Add `PROSE_CHUNKER_VERSION = 2` constant** — fold into `importFromContent`'s hash so existing CJK-affected pages auto-re-chunk on next sync

This is one focused PR. Test fixtures: dense CJK paragraph (no spaces), mixed CJK+English, emoji + symbol edge cases. After fix, our 158 pages re-chunk and recover embeddings on next notion-sync run.

---

> Tracking: chengzehsu/gbrain has a fork running this fix as a separate branch; happy to send a PR rebased on upstream master once you confirm scope. Ref: garrytan/gbrain#638 covers two unrelated improvements (server-side tier boost, split-hash mapper-only fast-path) — this CJK chunker fix is a third independent item.

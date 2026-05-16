---
title: >-
  extract links --source fs creates 0 links: slug mismatch between fs-resolver
  and DB-import normalization
type: issue
slug: issue-551
createdAt: '2026-05-01T01:43:33Z'
number: 551
state: closed
labels: []
author: lminsl
assignees: []
comments: 1
created_at: '2026-05-01T01:43:33Z'
closed_at: '2026-05-10T03:35:33Z'
url: 'https://github.com/garrytan/gbrain/issues/551'
---
# extract links --source fs creates 0 links: slug mismatch between fs-resolver and DB-import normalization

**State**: closed | **Labels**: none
**Author**: lminsl | **Comments**: 1

## Symptom

`gbrain extract links --source fs --dir <vault>` reports `Links: created 0` even when the dry-run preview enumerates thousands of valid `[[wiki-link]]` candidates from real markdown files.

```
$ gbrain extract links --source fs --dir ~/brain --dry-run | tail
Career/Summer 2026/insitro → Career/Summer 2026/Recursion Pharmaceuticals (mentions)
Career/Summer 2026/Citadel → Career/Summer 2026/MOC - Summer 2026 (mentions)
Links: (dry run) would create 3641 from 2689 pages

$ gbrain extract links --source fs --dir ~/brain
Links: created 0 from 2689 pages
```

This is **distinct from #443** (the `unnest()` silent-drop). To verify, I patched `addLinksBatch` to use per-row scalar inserts instead of `unnest()`, added a debug log, and re-ran. The function is invoked correctly with batches of 100, but every per-row INSERT inserts 0 rows.

## Root cause

The fs-source extractor emits raw filesystem-path slugs:

```
{"from_slug":"Research/Knowledge-base/Anthropic Life Sciences",
 "to_slug":"Research/Knowledge-base/AI Drug Discovery Landscape",
 ...}
```

But `gbrain import` normalizes slugs (lowercase, spaces→dashes, collapses `Foo/Foo.md` to `foo/foo`):

```
$ gbrain query "Anthropic Life Sciences"
[0.86] research/knowledge-base/anthropic-life-sciences/anthropic-life-sciences -- # Anthropic Life Sciences (MOC)
```

So `WHERE pages.slug = $1` with `$1 = 'Research/Knowledge-base/Anthropic Life Sciences'` finds 0 rows. INSERT inserts 0. `addLinksBatch` returns 0. No error raised, the `created` counter stays at 0.

## Reproducer

Standard Obsidian vault with `[[wiki-links]]` and capitalized/spaced directory names (uses `Knowledge-base/`, `Career/`, etc., none of which are on `DIR_PATTERN` either, but that's #424 — this is `--source fs` which bypasses that).

1. `gbrain init`
2. `gbrain import ~/vault --no-embed` — DB stores normalized slugs
3. `gbrain extract links --source fs --dir ~/vault --dry-run` — preview lists thousands of resolved candidates with raw-path slugs
4. `gbrain extract links --source fs --dir ~/vault` → `created 0`

## Fix surface

Either:

- **(a)** `extractMarkdownLinks` / `resolveSlug` should apply the same slug-normalization function used at import time, so emitted slugs match `pages.slug`. Preferred — keeps slug semantics consistent across the codebase.
- **(b)** `addLinksBatch` resolves input slugs through a normalization layer before the `pages.slug` lookup. Lazy fallback.

Both can coexist with the #443 unnest-silent-drop fix; they're independent bugs in the same code path.

## Environment

- gbrain 0.23.0
- PGLite (default)
- Bun 1.3.13
- Linux 6.8.0-90-generic

## Adjacent issues

- #424 (DIR_PATTERN whitelist) — same end-symptom on `--source db` for non-canonical dir names
- #443 (unnest silent-drop) — same end-symptom on payloads with `,`, `"`, `{`, `}`
- #445 (Korean slug flattening) — adjacent normalization issue in import path
- #531 (extract data-loss) — related class

This bug means `gbrain graph-query`, backlink-boost ranking, and the auto-link-on-`put_page` claim from `INSTALL_FOR_AGENTS.md` Step 4.5 don't function for any vault imported via `gbrain import` and re-extracted via `--source fs`.

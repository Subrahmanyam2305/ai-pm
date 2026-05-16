---
title: >-
  gbrain timeline-add and gbrain link are DB-only; markdown source of truth
  silently drifts
type: issue
slug: issue-344
createdAt: '2026-04-22T23:41:18Z'
number: 344
state: open
labels: []
author: jeffweishaupt
assignees: []
comments: 0
created_at: '2026-04-22T23:41:18Z'
url: 'https://github.com/garrytan/gbrain/issues/344'
---
# gbrain timeline-add and gbrain link are DB-only; markdown source of truth silently drifts

**State**: open | **Labels**: none
**Author**: jeffweishaupt | **Comments**: 0

## Bug

`gbrain timeline-add` and `gbrain link` insert into the DB (`timeline_entries` / `links` tables) but don't touch the source markdown files. Since markdown is the source of truth and `gbrain import` rebuilds from files, these DB-only entries silently drift — they survive until the next full re-import, then vanish.

**Trace:**

- `timeline-add` → `src/core/operations.ts:776` → `engine.addTimelineEntry(...)` → pure SQL INSERT (`postgres-engine.ts:736`, `pglite-engine.ts:688`)
- `link` → `engine.addLink(...)` → same shape (`postgres-engine.ts:371`, `pglite-engine.ts:347`)

No file write in either path.

Related: #117 fixed the inverse drift direction (markdown edits not flushed to DB) by adding `gbrain relink` and wiring `reconcilePageLinks` into `importFromContent`. This issue is the other direction: DB mutations from CLI commands aren't flushed to markdown.

**Expected:** Either write-through to the markdown file (append `- **YYYY-MM-DD** | text` to the `## Timeline` section, or append a wikilink to a designated section / frontmatter `links:` array), or print a warning that the change is DB-only and will not survive re-import. Same call should apply to `gbrain link`.

**Reproduction:**

```bash
gbrain timeline-add people/some-person 2026-04-22 "Test entry."
# Entry appears in `gbrain timeline people/some-person`
# But: `git diff` in the brain repo shows no changes
# Next `gbrain import` will not pick it up from markdown
```

### Environment

- gbrain v0.17.0 (commit 55ca498)
- Postgres + pgvector engine
- 109 pages

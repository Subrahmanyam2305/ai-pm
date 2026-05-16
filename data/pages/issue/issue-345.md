---
title: >-
  gbrain import walker doesn't apply isSyncable(); READMEs become orphan pages
  and drag brain_score (third instance of walker-drift class)
type: issue
slug: issue-345
createdAt: '2026-04-22T23:42:03Z'
number: 345
state: open
labels: []
author: jeffweishaupt
assignees: []
comments: 0
created_at: '2026-04-22T23:42:03Z'
url: 'https://github.com/garrytan/gbrain/issues/345'
---
# gbrain import walker doesn't apply isSyncable(); READMEs become orphan pages and drag brain_score (third instance of walker-drift class)

**State**: open | **Labels**: none
**Author**: jeffweishaupt | **Comments**: 0

## Bug

Third instance of the same walker-drift class flagged in #202 (extract walker) and adjacent to #256 (artifact dirs in `isSyncable`): `gbrain import` and `gbrain sync` disagree about what counts as a page.

`isSyncable()` in `src/core/sync.ts:89` excludes `schema.md`, `index.md`, `log.md`, `README.md` — and `gbrain sync` honors this:

```ts
const skipFiles = ['schema.md', 'index.md', 'log.md', 'README.md'];
```

But `gbrain import` (`src/commands/import.ts:50` → `collectMarkdownFiles`) walks every `.md`/`.mdx` and imports it without calling `isSyncable()`:

```ts
} else if (entry.endsWith('.md') || entry.endsWith('.mdx')) {
  files.push(full);
}
```

Effect: every full import re-introduces directory READMEs (`companies/README.md`, `people/README.md`, etc.) as page records. Nothing links to them, `orphans.ts` counts them, and brain_score's `noOrphans` factor drops accordingly.

On a 109-page brain, 6 README orphans = ~5.5% orphan rate = ~1 point lost on the noOrphans component (worth 15 of 100). User-visible cost #202 didn't surface — that issue framed it as "page count is misleading."

**Suggested fix:**

Quick fix: call `isSyncable(relativePath)` in `runImport`'s file loop. Two-line patch.

Long-term (matches what #202's reporter proposed): extract a shared `shouldWalk(path)` helper out of `isSyncable` and have all three walkers (`sync`, `import`, `extract`) call it so they can't drift apart again. This would close #202 and this issue in one PR.

**Reproduction:**

```bash
gbrain query "SELECT slug FROM pages WHERE slug LIKE '%/readme'"
# Returns one row per directory README: companies/readme, people/readme, etc.
```

### Environment

- gbrain v0.17.0 (commit 55ca498)
- Postgres + pgvector engine
- 109 pages

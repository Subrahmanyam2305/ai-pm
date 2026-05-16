---
title: >-
  Korean filename slug flattening drops Korean characters and causes file
  collisions on import
type: issue
slug: issue-445
createdAt: '2026-04-26T09:54:56Z'
number: 445
state: closed
labels: []
author: sjhgood99
assignees: []
comments: 1
created_at: '2026-04-26T09:54:56Z'
closed_at: '2026-05-10T03:35:43Z'
url: 'https://github.com/garrytan/gbrain/issues/445'
---
# Korean filename slug flattening drops Korean characters and causes file collisions on import

**State**: closed | **Labels**: none
**Author**: sjhgood99 | **Comments**: 1

**GBrain version**. 0.20.4

**Symptom**

Importing a vault that mixes Korean (Hangul) titles, numeric prefixes, and English words into GBrain (Postgres backend) silently drops 34% of files and severely degrades wikilink resolution.

In my case the vault has 1,099 markdown files but `gbrain stats` only reports `Pages: 727` after `gbrain import`, with no error in the import log. The remaining 372 files (34%) are silently lost.

## Reproduction

Create a vault directory with files like:

```
30_📄permanent_notes/
  206 어떻게 허원님을 배울까.md
  304 CEO.md
  408 Personal Knowledge Management.md
  502 Method.md
10_project_notes/12_questions/
  201 Mk1.md
  202 Mk4.md
  206.md          <-- short variant
```

Run `gbrain import <path> --no-embed` then `gbrain embed --stale`.

## What happens

### A. File loss (silent)

Multiple files in the same directory whose Korean portions of the title are stripped collide on the same slug, so only the last one survives.

Example slugs after import:
- `206 어떻게 허원님을 배울까.md` → slug `10_project_notes/12_questions/206` (Korean dropped)
- `206.md` (different file in the same folder) → slug `10_project_notes/12_questions/206`
- → second `INSERT` either replaces the first or is silently skipped, no log entry

In my vault this collision pattern accounts for 372 missing pages (34% loss), including high-value notes such as `허원`, `구요한`, `📖 200 Literature`, `408 Personal Knowledge Management`, `글쓰기 워크플로우`, `CMDS Guide`.

### B. Wikilink resolution near-zero

Even for files that survive, body wikilinks fail to match because the resolver compares the wikilink display text (e.g. `[[206 어떻게 허원님을 배울까]]`) against the flattened slug (`10_project_notes/12_questions/206`) and finds nothing.

In my graph: 990 body wikilink attempts → 133 resolved (13%). The other 857 fall to dangling.

### C. Frontmatter `axis` field unsupported

The Korean ZK convention often uses an `axis:` frontmatter field whose value is a wikilink, e.g.:

```yaml
axis: "[[304 CEO]]"
```

The current `FRONTMATTER_LINK_MAP` (`src/core/link-extraction.ts:519` or equivalent compiled location) only recognizes `key_people`, `attendees`, `investors`, `sources`, `related`, `see_also`. The Korean ZK system treats `axis` as a structural primary link; without it, frontmatter-driven graph signal disappears entirely.

## Why it matters

For Korean (and presumably Japanese, Chinese, Cyrillic) users, this is not a soft preference. With the current behavior:

- 34% of pages are silently dropped (no warning, no JSON report)
- Body wikilink coverage drops from ~90% expected to 13%
- `gbrain doctor` reports `brain_score 45/100` and `graph_coverage 4%` even when the user has rich frontmatter linkage
- `gbrain extract links --source db` returns 0 created links and gives no diagnostic

A user has no way to discover this without instrumenting the DB directly.

## Proposed fixes

### Fix 1. Slug generation should preserve uniqueness, not flatten + collide

Two options that should both ship:

(a) **Romanize Korean characters** instead of replacing with `_`. e.g. via a hangul → revised romanization library, so `206 어떻게 허원님을 배울까` → `206-eotteohge-heowonnimeul-baeulkka`.

(b) **Optional LLM-translate slug** during import for non-ASCII title segments. Cost on Haiku is ~$0.50 per 1,000 titles. Cache results to avoid retranslating on subsequent imports. Preserve numeric/English prefixes verbatim, only translate the non-ASCII portion. Result: `206-how-to-learn-from-heowon`.

Either way, the slug generator must guarantee in-folder uniqueness; if a collision is detected, append a deterministic suffix (`-2`, `-3`) and emit a warning to stderr so the user can find it.

### Fix 2. Wikilink resolver should consult a display-name → slug mapping

Build a one-time mapping during import (`title` field → `slug`) and persist it. The link extractor's `resolveSlug` should look up wikilink display text in this mapping before giving up.

### Fix 3. `FRONTMATTER_LINK_MAP` should be configurable

Add user-extensible map config, e.g. in `gbrain config`:

```yaml
frontmatter_link_fields:
  - axis
  - Links
  - related
  - see_also
  ... (existing)
```

So vault-specific conventions can be honored without core patches.

### Fix 4. Import should emit a JSON skip report

When a file is dropped due to slug collision (or any other reason), log it to a structured report at `~/.gbrain/import-skipped-<timestamp>.json` so users can detect the loss.

## Workaround I'm using

I built a Python sidecar that:
1. Walks the vault filesystem directly
2. Detects pages missing from GBrain DB (LEFT JOIN on title/path)
3. Inserts the missing pages with manually-translated slugs (numeric prefix preserved, Korean → English via Haiku)
4. Maintains a separate display-name → slug mapping for wikilink resolution
5. Inserts links directly into the `links` table

This restored my graph_coverage from 0% → 60% but it's clearly not the right place to live; this should be in core.

## Environment

- macOS 26.2 arm64
- Bun 1.3.13
- Node 24.15
- GBrain 0.20.4
- Supabase Postgres
- vault: ~1,099 Korean Obsidian notes with numeric ZK prefixes and Korean+English titles

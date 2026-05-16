---
title: >-
  doctor: whoknows_health should skip when brain has no person/company pages
  (like graph_coverage)
type: issue
slug: issue-1067
createdAt: '2026-05-16T07:30:20Z'
number: 1067
state: open
labels: []
author: agrodrigo
assignees: []
comments: 0
created_at: '2026-05-16T07:30:20Z'
url: 'https://github.com/garrytan/gbrain/issues/1067'
---
# doctor: whoknows_health should skip when brain has no person/company pages (like graph_coverage)

**State**: open | **Labels**: none
**Author**: agrodrigo | **Comments**: 0

**What happened?**

`doctor` reports `whoknows_health: WARN — fixture missing`. After creating
`test/fixtures/whoknows-eval.jsonl` with hand-labeled queries, the warning
clears, but `gbrain eval whoknows <fixture>` then returns `(no results)`
for every query — because `findExperts` filters on
`DEFAULT_TYPES = ['person', 'company']` (`src/commands/whoknows.ts:74`)
and my brain has only `code`, `transcript`, `note` pages.

The user receives no signal that the feature is conceptually N/A for their
brain type — they create a fixture, the warning silences, but the eval
gate they're supposedly meant to run will permanently fail.

**What did you expect?**

`whoknows_health` should detect "no person/company pages exist" and
report N/A — mirroring the existing pattern in `graph_coverage`:
> `graph_coverage: No entity pages — graph_coverage not applicable (markdown-only brain)`

**Steps to reproduce**
1. Use a brain with only `code`/`transcript`/`note` pages (e.g. a
   code-source-only brain).
2. Run `gbrain doctor` → `whoknows_health: WARN — fixture missing`.
3. Create `test/fixtures/whoknows-eval.jsonl` per the warning's
   suggested format.
4. Run `gbrain eval whoknows test/fixtures/whoknows-eval.jsonl` →
   VERDICT: FAIL with "(no results)" for every query, regardless of
   query quality.

**Environment**
- gbrain version: 0.33.2.1
- OS: macOS 25.5.0 (darwin)
- Bun version: (recent)
- Database: self-hosted Postgres (pgvector standalone via Docker)

**Code references**
- `src/commands/whoknows.ts:74` — `DEFAULT_TYPES: PageType[] = ['person', 'company']`
- `src/commands/eval-whoknows.ts:36` — eval imports `findExperts` directly
- `src/commands/doctor.ts` — `whoknows_health` check should gate on
  page-type presence (compare with `graph_coverage` pattern that already
  does this for entity pages).

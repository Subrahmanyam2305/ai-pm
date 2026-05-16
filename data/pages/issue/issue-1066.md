---
title: >-
  frontmatter audit doesn't respect .gbrain-ignore — flags files excluded from
  sync as MISSING_OPEN
type: issue
slug: issue-1066
createdAt: '2026-05-16T07:30:18Z'
number: 1066
state: open
labels: []
author: agrodrigo
assignees: []
comments: 0
created_at: '2026-05-16T07:30:18Z'
url: 'https://github.com/garrytan/gbrain/issues/1066'
---
# frontmatter audit doesn't respect .gbrain-ignore — flags files excluded from sync as MISSING_OPEN

**State**: open | **Labels**: none
**Author**: agrodrigo | **Comments**: 0

**What happened?**

`gbrain frontmatter audit` flags files as MISSING_OPEN even when their
paths are listed in `.gbrain-ignore`. In my code-source, the audit
reports 22 LLM prompt files under `backend/apps/laudos/llm_prompts/**`
even though I added that pattern to `.gbrain-ignore` and those files
are not in the indexed DB (`gbrain search` confirms they aren't synced).

**What did you expect?**

Audit should respect `.gbrain-ignore` like sync presumably does — if a
file is excluded from indexing, it shouldn't be reported as a frontmatter
issue. The `.gbrain-ignore` file itself says it's "documentation for now",
so this may be intentional/known.

**Steps to reproduce**
1. In a registered code-source, add a pattern to `.gbrain-ignore` (e.g.
   `backend/apps/laudos/llm_prompts/**`).
2. Run `gbrain frontmatter audit --source <id> --json`.
3. Audit still reports the excluded paths under `errors_by_code.MISSING_OPEN`.

**Environment**
- gbrain version: 0.33.2.1
- OS: macOS 25.5.0 (darwin)
- Bun version: (recent, installed via curl)
- Database: self-hosted Postgres (pgvector standalone via Docker)

**Code reference**
- `src/commands/frontmatter.ts` — filesystem walk in `audit`/`generate`
  appears to have no `.gbrain-ignore` gate.

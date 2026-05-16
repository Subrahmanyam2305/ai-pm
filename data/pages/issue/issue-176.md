---
title: writing/ pages are inferred as concept
type: issue
slug: issue-176
createdAt: '2026-04-17T10:18:28Z'
number: 176
state: open
labels:
  - bug
author: realriplab
assignees: []
comments: 0
created_at: '2026-04-17T10:18:28Z'
url: 'https://github.com/garrytan/gbrain/issues/176'
---
# writing/ pages are inferred as concept

**State**: open | **Labels**: bug
**Author**: realriplab | **Comments**: 0

**What happened?**  
Pages under `writing/` were imported as `concept`.

**What did you expect?**  
Pages under `writing/` should be imported as `writing`, since `docs/GBRAIN_RECOMMENDED_SCHEMA.md` includes a `writing/` directory.

**Steps to reproduce**
1. Create a markdown file under `brain/writing/` without explicit `type` in frontmatter.
2. Run `gbrain sync --repo <brain> --full --no-pull`.
3. Check the imported page type or run `gbrain list --type writing`.

**Environment**
- gbrain version: `0.10.2`
- OS: macOS
- Bun version: `bun --version`
- Database: self-hosted Postgres

**`gbrain doctor --json` output**
```json
(paste output here)
```

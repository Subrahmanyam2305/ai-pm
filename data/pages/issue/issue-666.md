---
title: >-
  Bug: config embedding_dimensions do not really call OpenAICompatible invoke
  dimensions to body. no effects
type: issue
slug: issue-666
createdAt: '2026-05-06T07:01:02Z'
number: 666
state: closed
labels:
  - bug
author: f39516046
assignees: []
comments: 2
created_at: '2026-05-06T07:01:02Z'
closed_at: '2026-05-14T05:36:09Z'
url: 'https://github.com/garrytan/gbrain/issues/666'
---
# Bug: config embedding_dimensions do not really call OpenAICompatible invoke dimensions to body. no effects

**State**: closed | **Labels**: bug
**Author**: f39516046 | **Comments**: 2

**What happened?**
config.json config  embedding_dimensions:1536 

[import.files] start  Warning: skipped comms/index.md: Embedding dim mismatch: model Qwen3-VL-Embedding returned 4096 but schema expects 1536.


**What did you expect?**
if settings effects , request call OpenAICompatible provider api should return as 1536 , doesn't it ? 
actually embedding model provide 4096 dims.

**Steps to reproduce**
1.
2.
3.

**Environment**
- gbrain version:  0.27
- OS: ubuntu
- Bun version: (`bun --version`)
- Database: Supabase / self-hosted Postgres

**`gbrain doctor --json` output**
```json
(paste output here)
```


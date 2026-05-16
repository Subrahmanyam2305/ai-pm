---
title: vector serialization bug during migration to supabase
type: issue
slug: issue-91
createdAt: '2026-04-13T05:30:23Z'
number: 91
state: closed
labels:
  - bug
author: notjbg
assignees: []
comments: 2
created_at: '2026-04-13T05:30:23Z'
closed_at: '2026-05-10T03:34:37Z'
url: 'https://github.com/garrytan/gbrain/issues/91'
---
# vector serialization bug during migration to supabase

**State**: closed | **Labels**: bug
**Author**: notjbg | **Comments**: 2

**What happened?**

vector serialization bug during migration

**What did you expect?**

a clean migration

**Steps to reproduce**
1. Had on device database
2. moved to online database
3. got error

**Environment**
- gbrain version: (`gbrain version`) 0.92
- OS: macOS Tahoe latest
- Bun version: (`bun --version`) 1.3.12
- Database: Supabase / self-hosted Postgres both

**`gbrain doctor --json` output**
```json
(paste output here)
```


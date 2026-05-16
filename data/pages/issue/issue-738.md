---
title: Support Unicode Markdown paths in sync slug generation
type: issue
slug: issue-738
createdAt: '2026-05-08T09:03:07Z'
number: 738
state: open
labels: []
author: jxharp
assignees: []
comments: 0
created_at: '2026-05-08T09:03:07Z'
url: 'https://github.com/garrytan/gbrain/issues/738'
---
# Support Unicode Markdown paths in sync slug generation

**State**: open | **Labels**: none
**Author**: jxharp | **Comments**: 0

## Problem

`gbrain sync` derives page slugs from repo-relative Markdown file paths, but the current slugification strips non-ASCII characters. A Markdown file whose path segment is entirely Chinese can collapse to an empty slug and fail sync:

```text
Invalid slug: "". Slugs cannot be empty, start with /, or contain path traversal.
```

Observed examples from sync failure logs:

```text
场景设计路线图.md
工具使用.md
技术验证/技术方案/数据工程看板.md
资源/通用规范汉字表.md
```

This is painful for non-English brain repos because Markdown filenames are also the human-facing navigation layer. Asking users to rename every file to English/pinyin makes the repo less readable, while keeping Chinese filenames can break sync.

## Current behavior

From `src/core/sync.ts`, `slugifySegment()` keeps only:

```text
a-z
0-9
.
_
-
spaces
```

All Chinese characters are removed. For a pure Chinese filename, the generated slug can become empty.

## Expected behavior

GBrain should support Unicode/non-English Markdown paths without producing empty slugs.

Possible fixes:

1. Preserve Unicode letters/numbers in slugs instead of stripping them.
2. Add a deterministic fallback when slugification produces an empty segment, for example `u-<short-hash>`.
3. Support explicit stable slugs through frontmatter for sync files, if the declared slug passes validation.
4. Add a first-class `.gbrainignore` or documented include/exclude sync config so human-readable source files can coexist with machine-safe indexed files.

## Why this matters

For Chinese users, readable Markdown filenames are normal:

```text
当前产品方案.md
架构方案.md
任务状态.md
```

But today those names are unsafe for sync. The workaround is to use English filenames like `product-current.md` and maintain a Chinese `README.md` mapping table. That works, but it is awkward and surprising for a Markdown-first memory system.

## Environment

- GBrain version: `0.28.12`
- Engine: PostgreSQL + pgvector
- Sync source: Git-backed Markdown brain repo



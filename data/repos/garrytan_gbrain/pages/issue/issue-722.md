---
title: 'Bug: gbrain import flattens dir/slug paths to bare slugs'
type: issue
slug: issue-722
createdAt: '2026-05-07T19:38:21Z'
number: 722
state: open
labels: []
author: lylaserviceagent
assignees: []
comments: 0
created_at: '2026-05-07T19:38:21Z'
url: 'https://github.com/garrytan/gbrain/issues/722'
---
# Bug: gbrain import flattens dir/slug paths to bare slugs

**State**: open | **Labels**: none
**Author**: lylaserviceagent | **Comments**: 0

## Problem

When importing pages from a directory structure like `people/shaambhav.md`, `gbrain import` flattens the path to just slug `shaambhav`, discarding the directory prefix.

This means:
1. Wikilinks like `[[people/shaambhav]]` don't resolve (the slug is just `shaambhav`)
2. Two files like `people/john.md` and `companies/john.md` would collide
3. The directory structure the user organized is lost

## Steps to Reproduce

```bash
mkdir -p /tmp/test-import/people
echo '---\ntype: person\ntitle: John\n---\n\nTest' > /tmp/test-import/people/john.md
gbrain import /tmp/test-import
gbrain get john  # Works, but slug is 'john' not 'people/john'
```

## Expected Behavior

Either:
- Preserve the directory prefix in the slug (`people/john`), OR
- Add a `--preserve-path` flag to opt into path-preserving slugs

## Current Workaround

Use `gbrain put <slug> --content <content>` individually instead of `gbrain import`, which preserves whatever slug you provide.

## Environment
- gbrain v0.28.7
- PGLite backend


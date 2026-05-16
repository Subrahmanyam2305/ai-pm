---
title: Refactor domain intelligence renderer composition and manifest controls
type: issue
slug: issue-315
createdAt: '2026-04-22T04:02:07Z'
number: 315
state: closed
labels: []
author: 0xSparta
assignees: []
comments: 1
created_at: '2026-04-22T04:02:07Z'
closed_at: '2026-04-22T04:04:57Z'
url: 'https://github.com/garrytan/gbrain/issues/315'
---
# Refactor domain intelligence renderer composition and manifest controls

**State**: closed | **Labels**: none
**Author**: 0xSparta | **Comments**: 1

## What to build

Refactor the domain intelligence renderer into deeper composition modules and extend manifest-level render controls so the new playbook-first projection model is intentionally composed rather than accreted inside one markdown assembly path.

This slice should consolidate the new rendering surfaces behind clean module boundaries and configurable render controls while preserving compatibility with current intelligence build commands and sidecar outputs.

## Acceptance criteria

- [ ] The intelligence markdown projection is composed through clearer renderer responsibilities rather than one monolithic assembly path
- [ ] Manifest render controls can govern new projection behavior such as summary visibility, playbook path rendering, state-binding mode, and detail level
- [ ] Existing intelligence build commands and output paths remain compatible
- [ ] The refactor improves maintainability without regressing the rendered operator-facing artifact

## Blocked by

- Blocked by #311
- Blocked by #312
- Blocked by #313
- Blocked by #314


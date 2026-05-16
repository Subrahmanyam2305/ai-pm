---
title: Explicit phase-based operator path for playbook intelligence domains
type: issue
slug: issue-311
createdAt: '2026-04-22T04:02:04Z'
number: 311
state: closed
labels: []
author: 0xSparta
assignees: []
comments: 1
created_at: '2026-04-22T04:02:04Z'
closed_at: '2026-04-22T04:04:54Z'
url: 'https://github.com/garrytan/gbrain/issues/311'
---
# Explicit phase-based operator path for playbook intelligence domains

**State**: closed | **Labels**: none
**Author**: 0xSparta | **Comments**: 1

## What to build

Add an explicit phase-based default operator path for playbook-oriented intelligence manifests so a human or agent can derive the end-to-end operating sequence directly from the rendered markdown.

This slice should render the mainline path as named phases and call out interrupt branches explicitly instead of forcing the reader to infer execution flow across multiple sections. The phase model should remain compatible with the current deterministic intelligence pipeline and fit naturally into the new playbook-first projection shape.

## Acceptance criteria

- [ ] A playbook-oriented intelligence object renders a dedicated phase-based operator path section in `latest.md`
- [ ] The default path is expressed as an ordered sequence of phases rather than only as distributed narrative across sections
- [ ] Important interrupt branches are surfaced explicitly in the rendered markdown
- [ ] Non-playbook or non-enabled render modes are not unintentionally forced into the same phase-based presentation

## Blocked by

- Blocked by #310


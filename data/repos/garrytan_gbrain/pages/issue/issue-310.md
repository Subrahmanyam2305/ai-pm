---
title: Playbook-first executive summary shell for domain intelligence objects
type: issue
slug: issue-310
createdAt: '2026-04-22T04:02:03Z'
number: 310
state: closed
labels: []
author: 0xSparta
assignees: []
comments: 1
created_at: '2026-04-22T04:02:03Z'
closed_at: '2026-04-22T04:04:53Z'
url: 'https://github.com/garrytan/gbrain/issues/310'
---
# Playbook-first executive summary shell for domain intelligence objects

**State**: closed | **Labels**: none
**Author**: 0xSparta | **Comments**: 1

## What to build

Create a playbook-first top-of-document shell for domain intelligence markdown outputs so the primary read path begins with a concise executive summary instead of layered, partially duplicative metadata surfaces.

This slice should make the rendered markdown immediately useful to an operator by consolidating the recommended path, top priorities, top watchouts, and distinct readiness/freshness signals into one compact opening section. The result should reduce repetition across the current decision panel, recommendation surface, and repeated thesis content while preserving the existing underlying intelligence build outputs.

## Acceptance criteria

- [ ] A built playbook-oriented intelligence object renders a single concise executive summary near the top of `latest.md`
- [ ] The top-of-document summary clearly distinguishes structural readiness from freshness/refresh status
- [ ] Obvious duplication between the current decision panel, recommendation surface, and repeated thesis-like top matter is materially reduced
- [ ] Existing sidecar outputs (`latest.json`, `diagnostics.json`, `experiments.json`, history) remain intact and compatible

## Blocked by

None - can start immediately


---
title: 'check-resolvable Check 5: trigger routing eval'
type: issue
slug: issue-348
createdAt: '2026-04-23T01:29:24Z'
number: 348
state: closed
labels: []
author: ekalpas
assignees: []
comments: 1
created_at: '2026-04-23T01:29:24Z'
closed_at: '2026-04-23T01:32:24Z'
url: 'https://github.com/garrytan/gbrain/issues/348'
---
# check-resolvable Check 5: trigger routing eval

**State**: closed | **Labels**: none
**Author**: ekalpas | **Comments**: 1

Deferred from PR #325 (v0.16.4). The `gbrain check-resolvable` CLI shipped with 4 of the 6 originally-planned checks; this is one of the two deferred during plan-ceo-review.

## What

Add detection logic so `gbrain check-resolvable` verifies every skill's own frontmatter `trigger:` entries route back to itself in `skills/RESOLVER.md`.

## Why

A skill that says "trigger on 'ship deploy'" but whose RESOLVER.md entry doesn't claim those terms is silently unreachable. The current reachability check only validates that every RESOLVER.md entry points at a skill that exists; it does not validate the reverse direction (every skill's declared triggers are actually in RESOLVER.md).

## How

1. Parse each `skills/*/SKILL.md` frontmatter for `trigger:` / `voice_triggers:` lists.
2. Parse `skills/RESOLVER.md` into `{skill → [keywords]}` routing.
3. For each skill, check that each declared trigger keyword has at least one RESOLVER.md match pointing back at that skill.
4. Add a new issue type (e.g. `mis_route` or `unreachable_trigger`) to `CheckResolvableReport`.
5. Update `DEFERRED[]` in `src/commands/check-resolvable.ts` to drop Check 5 once landed.

## Acceptance

- New check runs under `gbrain check-resolvable` (default + `--json`).
- Fails loud on the first known mis-route in the current tree (or reports clean if none exist today).
- Unit test in `test/check-resolvable.test.ts` covers at least: skill declares trigger X, RESOLVER.md missing X → flagged; skill declares trigger X, RESOLVER.md routes X to a different skill → flagged.

## Effort

~2-4 hrs including tests. Not mechanical — needs new parser + routing model.

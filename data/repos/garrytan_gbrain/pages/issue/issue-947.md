---
title: >-
  gbrain doctor --fast reports 'Health score: 90/100' while skipping DB
  connection check
type: issue
slug: issue-947
createdAt: '2026-05-13T03:47:30Z'
number: 947
state: closed
labels: []
author: upcechet
assignees: []
comments: 1
created_at: '2026-05-13T03:47:30Z'
closed_at: '2026-05-13T04:06:32Z'
url: 'https://github.com/garrytan/gbrain/issues/947'
---
# gbrain doctor --fast reports 'Health score: 90/100' while skipping DB connection check

**State**: closed | **Labels**: none
**Author**: upcechet | **Comments**: 1

## Summary
`gbrain doctor --fast` prints `Health score: 90/100. All checks OK (some warnings).` while simultaneously emitting `[WARN] connection: Skipping DB checks (--fast mode...)`. The aggregate score is computed across checks that didn't run. Looks reassuring while hiding the fact that the most important check (DB reachability) was skipped.

## Environment
- gbrain 0.28.12
- macOS 26.5

## Repro
```
$ gbrain doctor --fast
[WARN] resolver_health: Could not find skills directory
[WARN] connection: Skipping DB checks (--fast mode; remove --fast for full)
[OK]   pgvector: Extension installed
[OK]   schema_version: Version 39 (latest: 39)
...
Health score: 90/100. All checks OK (some warnings).
```

The user sees 90/100 and assumes the brain is healthy. The brain might be unreachable.

## Impact
- Agents and humans use `gbrain doctor --fast` as a quick health probe (e.g., in shell-init checks). A misleading 90 invites false positives.
- Compounds with the broader pattern of silent-degrade in gbrain (`--source` ignored, `query` returns [], `auto_links` skipped) — every "looks OK on the surface" footgun erodes trust.

## Expected
Either:
1. Don't compute a score in `--fast` mode (just print check statuses)
2. Compute score from only the checks that actually ran, AND label it differently (e.g., `Health score (fast mode, no DB): 8/9 checks OK`)
3. Cap score at the count of checks that ran (5/10 ran, max possible is 50/100)

## Actual
Score includes skipped-check slots as if they passed.

## One-liner suggested fix
```diff
- const score = (ok / total) * 100;
+ const ran = ok + warn + err;
+ const score = ran === 0 ? 0 : Math.round((ok / ran) * 100);
+ const label = skipped > 0 ? `Health score (partial, ${skipped} skipped)` : 'Health score';
```

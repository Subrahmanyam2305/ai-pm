---
title: >-
  test/migrations-v0_14_0.test.ts: 'Phase B host-work entry dedup' test times
  out at 5001ms on slower hardware
type: issue
slug: issue-298
createdAt: '2026-04-21T11:32:13Z'
number: 298
state: open
labels: []
author: orendi84
assignees: []
comments: 1
created_at: '2026-04-21T11:32:13Z'
url: 'https://github.com/garrytan/gbrain/issues/298'
---
# test/migrations-v0_14_0.test.ts: 'Phase B host-work entry dedup' test times out at 5001ms on slower hardware

**State**: open | **Labels**: none
**Author**: orendi84 | **Comments**: 1

## Summary

The test `Bug 5 — Phase B host-work entry dedup > first run writes the entry, second run is a skip` in `test/migrations-v0_14_0.test.ts:62` deterministically fails on my MacBook with the default bun test 5000ms timeout. The test runs `v0_14_0.orchestrator()` twice in a single test case, which just barely exceeds the default budget on my hardware.

## Reproduction

Running the specific test in isolation, 5 consecutive times:

| Run | Duration | Result |
|-----|----------|--------|
| 1   | 5001.11ms | fail |
| 2   | 5001.21ms | fail |
| 3   | 5001.97ms | fail |
| 4   | 5001.60ms | fail |
| 5   | 5001.74ms | fail |

Command used:
```
bun test test/migrations-v0_14_0.test.ts -t "first run writes the entry, second run is a skip"
```

All 5 runs timed out at exactly the 5000ms mark, never passing.

## Environment

- macOS (Darwin 25.4.0, Apple Silicon)
- bun test default 5000ms per-test timeout
- `gary/customize-schema` branch based on `master` at `b5fa3d0`

## Proposed fix

Add an explicit per-test timeout (e.g. 15000ms) to the `test(...)` call at line 62. Running two orchestrator calls in the same test is fine, but the budget needs to accommodate slower hardware:

```ts
test('first run writes the entry, second run is a skip', async () => {
  // ... existing body
}, 15000);
```

## Workaround

In the meantime, running `bun test --timeout 15000` globally gets the full suite passing.

Happy to send a PR if useful.

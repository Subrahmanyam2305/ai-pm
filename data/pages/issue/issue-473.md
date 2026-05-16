---
title: E2E mechanical.test.ts breaks under bun test 1.2.x batch beforeAll model
type: issue
slug: issue-473
createdAt: '2026-04-27T14:30:10Z'
number: 473
state: closed
labels: []
author: vinsew
assignees: []
comments: 2
created_at: '2026-04-27T14:30:10Z'
closed_at: '2026-05-10T03:34:41Z'
url: 'https://github.com/garrytan/gbrain/issues/473'
---
# E2E mechanical.test.ts breaks under bun test 1.2.x batch beforeAll model

**State**: closed | **Labels**: none
**Author**: vinsew | **Comments**: 2

## Summary

Running `bun test test/e2e/mechanical.test.ts` against a fresh Postgres 17 produces 64 / 78 fails. Root cause is a mismatch between the test file's per-describe isolation assumption and bun test 1.2.x's execution model.

Reproduced on:
- bun 1.2.19, macOS, Postgres 17.6 (Homebrew)
- `DATABASE_URL=postgresql://wangyiyang@localhost:5432/gbrain_test bun test test/e2e/mechanical.test.ts`

## Root cause

bun test 1.2.x runs **every describe's `beforeAll` serially before any test starts**, then runs every `afterAll` after every test finishes. Verified with sentinel logging:

```
SENTINEL A.beforeAll done
SENTINEL B.beforeAll start    ← B.beforeAll runs while A's tests have not started
SENTINEL B.beforeAll done
SENTINEL A.test start         ← A.test sees B's truncate+import state
SENTINEL A.afterAll start     ← A.afterAll closes the shared engine
SENTINEL A.afterAll done
SENTINEL B.test start
SENTINEL B.test psql says pages = 16    ← real DB has 16 rows
                                        ← but engine connection is closed
```

This breaks two assumptions in `test/e2e/mechanical.test.ts`:

1. **Singleton engine in `helpers.ts`**: each `setupDB()` call does `db.disconnect()` + `new PostgresEngine()`, so describe N+1 closes the connection describe N's tests still need.

2. **Per-describe truncate-and-reimport**: many describes (`E2E: file_list LIMIT enforcement`, `E2E: Setup Journey`, `E2E: Schema Idempotency`, `E2E: RLS Verification`, `E2E: Parallel Import`, `E2E: Performance Baselines`, `E2E: Init Edge Cases` partial) call `setupDB()` (which TRUNCATEs all tables) without `importFixtures()` afterward. Under the batch model, whichever describe with no-import runs **last** in the beforeAll batch leaves the DB empty for every test that runs afterward — every `page_count.toBe(16)` test fails with `Received: 0` even though earlier describes did import.

## Partial fix already in patch stack

I applied a local fix in my fork that makes `setupDB`/`teardownDB` idempotent (only one `db.connect()` per process, `teardownDB` is a no-op until process exit). This drops failures **64 → 19** by eliminating the connection-close race. The remaining 19 are all caused by truncate-without-import describes wiping fixtures the next describe's tests still expect — which can only be fixed by reshaping the test file itself.

Patch reference: https://github.com/vinsew/gbrain/commit/905685e

## Suggested directions (pick one)

1. **Restructure mechanical.test.ts** so describes that don't import fixtures live in their own files (the existing `scripts/run-e2e.sh` already serializes per-file, so there's no cross-file race).

2. **Per-test setup** instead of per-describe `beforeAll` (each `test()` calls `setupDB()` itself). Slower but gives real isolation regardless of test runner ordering.

3. **Pin to a bun version with the older execution model**, if there was one. (I have not bisected.)

Happy to send a PR for whichever direction you prefer — wanted to surface the design question first since it touches a lot of files.

## Why this hasn't been seen before

The previous Docker-based `scripts/run-e2e.sh` is "ONE FILE AT A TIME" so cross-file races are caught, but the per-describe race within `mechanical.test.ts` only manifests when bun test fully evaluates all `beforeAll` calls in batch — which I'm seeing on 1.2.19. Possibly older bun versions ran them in describe-sequential order. CI may also run a different bun version that masks the bug.

## Related

- Surfaced while debugging PR #472 (`file_list` BigInt fix) — needed real Postgres E2E to verify the fix for a Postgres-only bug, hit this E2E framework issue first.

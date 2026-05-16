---
title: vector-grep-rrf-fusion adapter throws AIConfigError when run via gbrain-evals
type: issue
slug: issue-814
createdAt: '2026-05-10T17:40:25Z'
number: 814
state: open
labels: []
author: saurabh
assignees: []
comments: 0
created_at: '2026-05-10T17:40:25Z'
url: 'https://github.com/garrytan/gbrain/issues/814'
---
# vector-grep-rrf-fusion adapter throws AIConfigError when run via gbrain-evals

**State**: open | **Labels**: none
**Author**: saurabh | **Comments**: 0

## Summary

Running the `vector-grep-rrf-fusion` adapter from [gbrain-evals](https://github.com/garrytan/gbrain-evals) against gbrain `0.31.3` fails with `AIConfigError: AI gateway is not configured. Call configureGateway() during engine connect.` The graph-only `gbrain` adapter works fine; the issue is specifically on the embedding path.

The error message itself points back at gbrain (`fix: "This is a gbrain bug — file an issue at https://github.com/garrytan/gbrain/issues"`), so opening here. Happy to switch repos if it actually belongs in gbrain-evals.

## Repro

```sh
git clone https://github.com/garrytan/gbrain-evals.git
cd gbrain-evals
bun install
bun run eval:run:dev
```

The first adapter (`gbrain`, graph-only) completes:
```
P@5 49.1%, R@5 97.9%, 248/261 correct (run 1)
```

The second adapter (`vector-grep-rrf-fusion`) crashes during `init()`:

```
AIConfigError: AI gateway is not configured. Call configureGateway() during engine connect.
   fix: "This is a gbrain bug — file an issue at https://github.com/garrytan/gbrain/issues"

      at requireConfig (node_modules/gbrain/src/core/ai/gateway.ts:161:11)
      at embed (node_modules/gbrain/src/core/ai/gateway.ts:457:15)
      at importFromContent (node_modules/gbrain/src/core/import-file.ts:271:30)
      at async init (eval/runner/adapters/vector-grep-rrf-fusion.ts:65:15)
      at async scoreOneRun (eval/runner/multi-adapter.ts:339:31)
```

## Environment

- gbrain: `0.31.3` (commit `ef7794f`, pulled via `github:garrytan/gbrain#master`)
- gbrain-evals HEAD: `ef7794f fix(longmemeval-chart): headline as horizontal bar chart, no overflow`
- Bun: `1.3.13`
- Node: bundled with Bun
- OS: Ubuntu 24.04 (Linux 6.8.0-111-generic, x86_64)

`OPENAI_API_KEY` was unset for this run (default for `eval:run:dev`). Setting it doesn't change the error — the `embed()` path is reached before any gateway call would short-circuit on missing keys.

## Likely root cause

`importFromContent()` calls `embed()` from `core/ai/gateway.ts`, which calls `requireConfig()`. Nothing on the engine's `connect()` path calls `configureGateway()` — the contract `requireConfig()` describes ("Call configureGateway() during engine connect") isn't actually wired.

The graph-only adapter works because it never reaches `embed()`; only the embedding-bearing adapters trip the missing config.

## Workaround

Open question — would `configureGateway({ embed: <noop>, complete: <noop> })` from the adapter's `init()` be the supported way to wire fakes for tests/benchmarks, or is the gateway expected to auto-configure when the engine connects? Either is fine for downstream consumers, just want to know which path you'd take.

## Why we care

We're spiking `gbrain-evals` against our pinned gbrain to use as a regression gate (and downstream as the methodology for a per-customer "brain self-test" feature on each VM). The graph-only baseline is reproducing your published numbers exactly — we'd like to score the full multi-adapter comparison as well.

Thanks for shipping this — really useful work.

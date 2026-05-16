---
title: >-
  v0.13.0 migration shells out via process.execPath, breaks on bun-linked
  installs
type: issue
slug: issue-238
createdAt: '2026-04-20T01:53:04Z'
number: 238
state: closed
labels: []
author: EagleEyez1
assignees: []
comments: 4
created_at: '2026-04-20T01:53:04Z'
closed_at: '2026-05-10T03:35:26Z'
url: 'https://github.com/garrytan/gbrain/issues/238'
---
# v0.13.0 migration shells out via process.execPath, breaks on bun-linked installs

**State**: closed | **Labels**: none
**Author**: EagleEyez1 | **Comments**: 4

## Summary

`src/commands/migrations/v0_13_0.ts` re-invokes the gbrain CLI as a subprocess using `process.execPath` to run two phases (A: `gbrain init --migrate-only`, B: `gbrain extract links --source db --include-frontmatter`). On installs done via the blessed `git clone + bun install + bun link` path, `process.execPath` resolves to the bun binary (not gbrain), so Phase A runs `bun init` (bun's project-scaffolding command) and Phase B fails with `Script not found 'extract'`. Migration aborts before v11 SQL applies.

## Environment

- **OS:** Ubuntu 24.04 LXC on Proxmox 9.1.7
- **Node:** via Bun 1.x (no separate Node install)
- **Bun:** 1.x global
- **gbrain:** 0.13.1 (fresh pull from main during upgrade from v0.12.3)
- **Install path:** `bun link` from clone (per `INSTALL_FOR_AGENTS.md`)
- **Storage:** Postgres 17 on a separate LXC (not PGLite)

## Repro

~~~bash
cd ~/gbrain
git pull && bun install && bun link     # blessed install
gbrain apply-migrations --yes
# Phase A runs: `/home/user/.bun/bin/bun init --migrate-only`
#   -> bun interprets this as `bun init` (new-project scaffolder)
# Phase B then: `bun extract links --source db --include-frontmatter`
#   -> error: Script not found 'extract'
~~~

`process.execPath` resolves to bun's binary because bun is the executing runtime, not Node. The check "is this path our CLI entrypoint?" isn't made.

## Workaround

Apply v11 migration SQL directly via psql (adds `link_source` / `origin_page_id` / `origin_field` columns to `links`, swaps the unique constraint), then run Phase B manually:

~~~bash
psql -v ON_ERROR_STOP=1 -1 -f v11.sql
gbrain extract links --source db --include-frontmatter
# Mark complete in ~/.gbrain/migrations/completed.jsonl
~~~

## Proposed fix

Two options in order of robustness:

1. **Don't shell out.** Import the functions Phase A/B already call, and invoke them in-process. Migrations are same-package code; spawning a subprocess to run your own module is the anti-pattern.
2. **If shelling out is required** (e.g., for process-isolation during long migrations), resolve the binary deterministically — `require.resolve('gbrain/bin/gbrain')` or the `bin` field of the package manifest — not `process.execPath`.

Happy to send a PR for option 1 if you'd like.

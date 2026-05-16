---
title: >-
  v0.13.0 migration orchestrator shells out to 'bun run extract' which expects
  an npm script that doesn't exist in user vaults
type: issue
slug: issue-240
createdAt: '2026-04-20T04:23:29Z'
number: 240
state: closed
labels: []
author: jsclancy137
assignees: []
comments: 1
created_at: '2026-04-20T04:23:29Z'
closed_at: '2026-05-10T03:35:27Z'
url: 'https://github.com/garrytan/gbrain/issues/240'
---
# v0.13.0 migration orchestrator shells out to 'bun run extract' which expects an npm script that doesn't exist in user vaults

**State**: closed | **Labels**: none
**Author**: jsclancy137 | **Comments**: 1

Hit this on PGLite, gbrain 0.13.1.

## Symptom

```
$ gbrain apply-migrations --yes
=== Applying migration v0.13.0: Frontmatter becomes a graph ===
=== v0.13.0 — Frontmatter relationship indexing ===
note: package.json already exists, configuring existing project
error: Script not found "extract"
Migration v0.13.0 finished as PARTIAL.
```

## Cause

`src/commands/migrations/v0_13_0.ts` Phase B (backfill) shells out via `execSync` to invoke an `extract` npm script, expecting either:

- `bun run extract` to be defined in the user's vault `package.json`, OR
- the GBRAIN binary's own `package.json` to provide it

Neither is true. My vault is a markdown directory with no `package.json`. After the migration ran, my vault now has a generated `package.json` from `bun init` ("note: package.json already exists, configuring existing project") which suggests the orchestrator created one when it didn't find one.

The actual working CLI is `gbrain extract links --source db` (and `gbrain extract timeline --source db`). Subcommand `extract` exists at `src/commands/extract.ts`. The orchestrator should call the GBRAIN binary directly:

```js
execSync(`${GBRAIN} extract links --source db --include-frontmatter`, { ... })
execSync(`${GBRAIN} extract timeline --source db`, { ... })
```

…analogous to how Phase A correctly uses `${GBRAIN} init --migrate-only`.

## Side effect

The orchestrator 'configuring existing project' message suggests it's touching the vault's `package.json` and possibly `bun.lock` / `tsconfig.json` (which appeared in my Atlas vault directory after running). Worth confirming — leaving stray files in user vaults is unfortunate.

## Reproduce

1. gbrain ≤ 0.12.x brain that gets upgraded to 0.13.x
2. `gbrain apply-migrations --yes`
3. v0.13.0 migration partial-fails on Phase B

## Workaround

Run the extract commands manually after init:

```
gbrain extract links --source db
gbrain extract timeline --source db
```

Then either record completion in `~/.gbrain/migrations/completed.jsonl` manually or live with the partial-status warning.

## Env

- macOS 26.4.1 arm64
- gbrain 0.13.1 (master commit 5fd9cd2)
- PGLite engine
- Vault = plain markdown directory, no app code

Filed alongside #239 (schema bootstrap bug).

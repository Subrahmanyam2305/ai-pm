---
title: >-
  docs: fix first-time experience — remove fictional kindling, add recommended
  schema
type: pr
slug: pr-3
createdAt: '2026-04-07T06:14:24Z'
number: 3
state: closed
merged: true
author: garrytan
reviewers: []
created_at: '2026-04-07T06:14:24Z'
merged_at: '2026-04-07T06:16:23Z'
url: 'https://github.com/garrytan/gbrain/pull/3'
base: master
head: garrytan/fix-openclaw-refs
---
# PR #3: docs: fix first-time experience — remove fictional kindling, add recommended schema

**State**: closed (merged)
**Author**: garrytan
**Changes**: +undefined/-undefined across undefined files
**Branch**: garrytan/fix-openclaw-refs → master

## Summary

- **New: `docs/GBRAIN_RECOMMENDED_SCHEMA.md`** — full recommended brain schema: MECE directory structure, compiled truth + timeline pages, enrichment pipeline, resolver decision tree, skill architecture, cron jobs. Opinionated (YC references kept), personal details scrubbed.
- **Rewritten first-time experience** — "Try it" section is now a three-act story (Discovery → Import → Search) using the user's own data instead of fictional PG essays. OpenClaw paste references `https://github.com/garrytan/gbrain`, includes bun install fallback, and has the agent pick a dynamic semantic query.
- **Removed all `data/kindling/` references** — this directory never existed in any version. Fixed across README.md, docs/GBRAIN_V0.md, and docs/SQLITE_ENGINE.md.
- **OpenClaw paste step 5** links to the recommended schema doc so the agent can offer to restructure the user's knowledge base after import.

## Test Coverage

No code changes. All changes are documentation (markdown files only). Existing tests unaffected.

## Pre-Landing Review

Docs-only change. Three reviews cleared:
- **Eng Review**: CLEAR (1 issue resolved — paste wording ambiguity)
- **DX Review**: CLEAR (score 4/10 → 7/10, 2 issues resolved — schema doc path, bun fallback)
- **Codex Review**: 12 findings, 1 actionable (install path consistency). Rest were false positives or already addressed.

## Test plan
- [x] `grep -r "kindling" .` returns zero results
- [x] README OpenClaw paste references https://github.com/garrytan/gbrain
- [x] `docs/GBRAIN_RECOMMENDED_SCHEMA.md` exists
- [x] `bun test` — 94 pass (2 pre-existing failures from missing dep, unrelated)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

---
title: 'feat: GBrain v0.2.0 — incremental sync, file storage, install skill'
type: pr
slug: pr-2
createdAt: '2026-04-06T06:11:11Z'
number: 2
state: closed
merged: true
author: garrytan
reviewers: []
created_at: '2026-04-06T06:11:11Z'
merged_at: '2026-04-06T23:50:15Z'
url: 'https://github.com/garrytan/gbrain/pull/2'
base: master
head: garrytan/v0.2
---
# PR #2: feat: GBrain v0.2.0 — incremental sync, file storage, install skill

**State**: closed (merged)
**Author**: garrytan
**Changes**: +undefined/-undefined across undefined files
**Branch**: garrytan/v0.2 → master

## Summary

**GBrain v0.2.0** — Full port of the Postgres-native personal knowledge brain with hybrid RAG search.

### Core
- Pluggable `BrainEngine` interface with full Postgres + pgvector implementation
- 25+ CLI commands: get, put, list, search, query, import, sync, export, files, embed, tags, links, timeline, health, config, serve
- MCP server exposing 21 tools (mirrors CLI, drift-tested)
- 3-tier chunking (recursive, semantic, LLM-guided)
- Hybrid search: vector + keyword + RRF fusion + multi-query expansion + 4-layer dedup

### v0.2 Features
- `gbrain sync` with incremental git-to-brain sync and `--watch` mode
- `gbrain files` for binary file management in Supabase Storage
- Install skill for guided onboarding
- Tag reconciliation on reimport
- Config redaction for sensitive URLs

### CLI Polish (latest)
- **Version from one place**: `src/version.ts` reads from `package.json` (safe for compiled binaries). Fixed MCP server hardcoded `0.1.0`, bumped `skills/manifest.json`.
- **Upgrade detection fixed**: Reordered (node_modules → binary → clawhub), renamed npm→bun, `clawhub --version` instead of `which` to avoid false positives, 120s timeout on execSync.
- **Per-command `--help`**: All 28 commands have help text. Checked before DB connection so `gbrain get --help` works without a brain configured.
- **Unknown command handling**: Caught before `connectEngine()` to avoid wasting a DB round-trip on typos.
- **npm→bun standardization**: Fixed init.ts (npx→bunx), README (npm install→bun add).
- **Upgrade section in README**: Documents all three upgrade paths (bun, ClawHub, binary).

## Test Coverage
39 tests across 3 files. All pass.
- `test/markdown.test.ts` — frontmatter parsing, round-trip serialization
- `test/chunkers/recursive.test.ts` — delimiter splitting, overlap, chunk sizing
- `test/sync.test.ts` — manifest parsing, isSyncable filtering, pathToSlug conversion

CLI dispatch tests (--help, unknown command, version consistency) deferred to follow-up.

## Pre-Landing Review
No structural issues found in the CLI polish changes. String constant changes and dispatch logic only.

## Test plan
- [x] `bun test` — 39 tests pass
- [x] `gbrain --version` prints version from package.json
- [x] `gbrain get --help` prints help without DB connection
- [x] `gbrain upgrade --help` prints upgrade-specific help
- [x] `gbrain nonsense` prints "Unknown command" without DB connection
- [x] `grep -r 'npm' src/` — zero hits except node_modules detection comment
- [x] `grep -rn '0.1.0' src/ skills/` — zero hits

🤖 Generated with [Claude Code](https://claude.com/claude-code)

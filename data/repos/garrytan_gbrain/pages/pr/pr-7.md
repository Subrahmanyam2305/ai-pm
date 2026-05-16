---
title: 'feat: GBrain v0.3.0 — contract-first architecture + ClawHub plugin'
type: pr
slug: pr-7
createdAt: '2026-04-09T07:25:24Z'
number: 7
state: closed
merged: true
author: garrytan
reviewers: []
created_at: '2026-04-09T07:25:24Z'
merged_at: '2026-04-09T09:26:11Z'
url: 'https://github.com/garrytan/gbrain/pull/7'
base: master
head: garrytan/check-clawhub
---
# PR #7: feat: GBrain v0.3.0 — contract-first architecture + ClawHub plugin

**State**: closed (merged)
**Author**: garrytan
**Changes**: +undefined/-undefined across undefined files
**Branch**: garrytan/check-clawhub → master

## Summary

Contract-first refactor: single `operations.ts` defines 30 shared operations as the source of truth for CLI, MCP server, and tools-json. Eliminates CLI/MCP drift (was 27 CLI vs 21 MCP), adds ClawHub bundle plugin manifest, and rewrites all skills to be tool-agnostic.

**Contract-first foundation:**
- `src/core/operations.ts` — 30 operations with OperationContext, OperationError (typed error codes), dry_run on mutating ops, cliHints for CLI-specific behavior
- `importFile` split into `importFromFile` + `importFromContent` with `engine.transaction()` wrapping
- Idempotency hash now includes ALL fields (title, type, frontmatter, tags), passed through to putPage

**Surface rewrites:**
- `src/mcp/server.ts` — 233 → ~80 lines, generated from operations[]
- `src/cli.ts` — shared ops auto-registered, CLI-only commands kept as manual dispatch
- `tools-json` — generated FROM operations[], third contract surface eliminated
- 12 migrated command files deleted (get, put, delete, list, search, query, health, stats, tags, link, timeline, version)

**Plugin + CI:**
- `openclaw.plugin.json` — bundle plugin manifest with configSchema, MCP server config
- `.github/workflows/test.yml` — test on push/PR
- `.github/workflows/release.yml` — multi-platform builds (macOS arm64 + Linux x64) on version tags
- `package.json` — openclaw.compat, publish scripts, version 0.3.0

**CLI improvements:**
- `gbrain init --non-interactive --url <url>` for plugin mode (no TTY required)
- Post-upgrade version verification
- Config env var fallback: GBRAIN_DATABASE_URL > DATABASE_URL > config file

**Skills:**
- All 7 skills rewritten with tool-agnostic language (intent-based, not CLI commands)
- New `setup` skill (replaces `install`): auto-provision Supabase, AGENTS.md injection, TTHW < 2 min

**Schema:**
- `storage_url` column dropped from files table (storage_path is the only identifier)

## Test Coverage
Tests: 126 pass, 0 fail across 9 test files. New `test/parity.test.ts` verifies structural contract between operations, CLI, and MCP.

## Pre-Landing Review
Pre-Landing Review: 2 issues found, both fixed:
- [AUTO-FIXED] Idempotency hash mismatch — importFromContent hash formula differed from putPage stored hash. Fixed by passing content_hash through PageInput.
- [AUTO-FIXED] MCP dry_run not passthrough — hardcoded false in server context. Fixed to read from params.

## Test plan
- [x] All bun tests pass (126 tests, 0 failures)
- [x] Binary compiles (`bun build --compile`)
- [x] `--tools-json` outputs 30 operations
- [x] `--version` shows 0.3.0

🤖 Generated with [Claude Code](https://claude.com/claude-code)

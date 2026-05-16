---
title: >-
  near_symbol / symbol_kind / lang parameters operate on transcript prose, not
  parsed code — no real code index in v0.28.12
type: issue
slug: issue-948
createdAt: '2026-05-13T03:47:59Z'
number: 948
state: closed
labels: []
author: upcechet
assignees: []
comments: 1
created_at: '2026-05-13T03:47:59Z'
closed_at: '2026-05-13T04:06:34Z'
url: 'https://github.com/garrytan/gbrain/issues/948'
---
# near_symbol / symbol_kind / lang parameters operate on transcript prose, not parsed code — no real code index in v0.28.12

**State**: closed | **Labels**: none
**Author**: upcechet | **Comments**: 1

## Summary
The `mcp__gbrain__query` tool exposes `near_symbol`, `symbol_kind`, `lang`, and `walk_depth` parameters whose descriptions imply they operate over a parsed-code index ("Anchor retrieval at this qualified symbol name", "Filter to chunks where content_chunks.symbol_type matches"). In v0.28.12 they operate over transcript prose, not actual code. Symbol lookup returns Claude Code conversations that *mention* the symbol, not the file/line where it's defined.

The CLI subcommands referenced in the v0.19.0 / v0.20.0 release notes for "Cathedral II" code indexing — `gbrain code-def`, `gbrain code-refs`, `gbrain code-callers`, `gbrain code-callees` — also don't appear in `gbrain --help` output despite being listed in the help under "CODE INDEXING".

## Environment
- gbrain 0.28.12
- macOS 26.5

## Repro
EHS has a function `seedEhsSystemRoles` defined at `server/db/seed/roles.ts:59`. Look it up via each path:

```bash
# Ground truth (works, ~0.14s)
$ grep -rn "function seedEhsSystemRoles\|export.*seedEhsSystemRoles" server/ shared/
server/db/seed/roles.ts:59:export async function seedEhsSystemRoles(...)
server/db/seed/index.ts:214:    seedEhsSystemRoles,

# gbrain query with near_symbol (3s wall, wrong answer)
$ gbrain call query '{"query":"seedEhsSystemRoles","near_symbol":"seedEhsSystemRoles"}'
# → top hit: transcripts/claude-code/upkeepapp-ehs/2026-04-28-...  (score: 0.304)
#   This is a conversation that mentions the symbol, not the definition.

# gbrain query with symbol_kind: function (returns [])
$ gbrain call query '{"query":"PERMISSION_META source of truth","symbol_kind":"function"}'
# → []
```

## Impact
- `code-def` / `code-refs` / `code-callers` / `code-callees` are advertised at the top of `gbrain --help` as headline v0.20.0 features. They appear to not exist as CLI subcommands in v0.28.12.
- The `near_symbol` / `symbol_kind` params on `query` give the false impression of code-aware retrieval. They silently fall back to text matching against the transcript corpus.
- For any "where is X defined / who calls X" question, Grep beats gbrain by 10-100× and is 100% accurate. There's no signal that gbrain should be tried first.

## Expected
Either:
1. Ship the documented code index — parse code files into `content_chunks` with `symbol_type` populated, build `code_edges`, expose `code-def` / `code-refs` / `code-callers` subcommands as the help text implies, and have `near_symbol` actually anchor retrieval at the symbol's chunk.
2. OR: remove the symbol-flavored params from `query` and remove "CODE INDEXING (v0.19.0 / v0.20.0 Cathedral II)" from the `--help` output. False advertising erodes trust more than the missing feature does.

## Actual
Symbol-related machinery exists as parameter surface only; underneath, it's keyword-search over the transcript corpus.

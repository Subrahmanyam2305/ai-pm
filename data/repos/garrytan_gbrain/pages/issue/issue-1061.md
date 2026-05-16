---
title: >-
  mcp__gbrain__whoami throws unknown_transport on stdio MCP calls (v0.33 →
  v0.35.1.0)
type: issue
slug: issue-1061
createdAt: '2026-05-16T05:54:07Z'
number: 1061
state: open
labels: []
author: vincedk-alt
assignees: []
comments: 0
created_at: '2026-05-16T05:54:07Z'
url: 'https://github.com/garrytan/gbrain/issues/1061'
---
# mcp__gbrain__whoami throws unknown_transport on stdio MCP calls (v0.33 → v0.35.1.0)

**State**: open | **Labels**: none
**Author**: vincedk-alt | **Comments**: 0

## Summary

`mcp__gbrain__whoami` (the `whoami` MCP tool exposed by the gbrain MCP server) consistently throws `unknown_transport` when invoked via the Claude Code MCP client on a local stdio-bound gbrain serve process. The error message claims to be a transport-layer guard:

```
{
  "error": "unknown_transport",
  "message": "whoami called over a remote transport that did not thread ctx.auth. This is a transport bug — every remote call site must populate ctx.auth or set ctx.remote === false."
}
```

The error message labels itself as a transport bug ("every remote call site must populate ctx.auth or set ctx.remote === false") but the bug has persisted across v0.33 → v0.35.0.0 → v0.35.1.0 without resolution.

## Repro on v0.35.1.0 against a healthy brain

```
# Brain is healthy and recently rebuilt
$ gbrain doctor | grep -E "Health|embedding_provider"
  [OK] embedding_provider: lmstudio:text-embedding-nomic-embed-text-v1.5 ✓ 158ms, 768 dims, DB aligned
Health score: 95/100.

# Other MCP ops work fine
$ # via Claude Code MCP: mcp__gbrain__sources_list → returns 2 sources
$ # via Claude Code MCP: mcp__gbrain__get_stats → returns page_count, chunk_count, ...

# But whoami throws:
$ # via Claude Code MCP: mcp__gbrain__whoami → unknown_transport
```

## Root cause hypothesis

Per the error message itself: the `whoami` op handler asserts `ctx.auth || ctx.remote === false` and throws `unknown_transport` when both are falsy. The Claude Code stdio MCP client connects via the standard `gbrain serve` stdio transport, which historically sets `ctx.remote = false` (trusted local CLI). One of two things must have regressed:

A. The stdio dispatch path in `src/mcp/server.ts` stopped setting `ctx.remote = false` somewhere in the v0.33 → v0.34 wave.
B. The `whoami` op handler hardened to require `ctx.auth` AND `ctx.remote === false` (logical AND), where it previously accepted either alone, and the stdio path now fails the new test.

Either way, the result is that local-CLI consumers (which is most MCP users) can't call `whoami` at all.

## Suggested fix

Trace the `whoami` op handler in `src/core/operations.ts` (or wherever `whoami` is defined) and check what conditions it asserts on `ctx`. Compare against how the stdio dispatch in `src/mcp/server.ts` and `src/mcp/dispatch.ts` builds the `OperationContext`. Per CLAUDE.md v0.26.9 (F7b) notes, the trust boundary contract requires `ctx.remote === false` for trusted local sites; if `whoami` is gating on `ctx.auth` instead, that's the bug — stdio is local-trusted, not auth-bearing.

## Context

Discovered while running a brain rebuild (#1060 PR) and re-testing the MCP surface afterward to confirm v0.33 → v0.35 fixed any regressions. Every other gbrain MCP op I called works (`sources_list`, `get_stats`, `get_health`, `list_pages`, `delete_page`, etc.); only `whoami` throws.

Severity: low for me operationally (every other op works) but high for any setup that depends on identity introspection (e.g., multi-tenant brains, audit logging, OAuth client identification).


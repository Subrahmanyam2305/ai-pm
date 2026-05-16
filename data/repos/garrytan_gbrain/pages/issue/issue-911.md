---
title: >-
  Bug: extract_facts MCP tool schema malformed (entity_hints array missing
  items) — blocks all tool calls for OpenAI clients
type: issue
slug: issue-911
createdAt: '2026-05-12T10:16:23Z'
number: 911
state: open
labels: []
author: alessioalionco
assignees: []
comments: 0
created_at: '2026-05-12T10:16:23Z'
url: 'https://github.com/garrytan/gbrain/issues/911'
---
# Bug: extract_facts MCP tool schema malformed (entity_hints array missing items) — blocks all tool calls for OpenAI clients

**State**: open | **Labels**: none
**Author**: alessioalionco | **Comments**: 0

## Bug

`extract_facts` MCP tool has malformed schema: `entity_hints` is `type: 'array'` but missing required `items` declaration.

OpenAI Codex (and most JSON Schema validators) reject **all tool calls** in a session if **any** tool has malformed schema. So this single broken tool cascades — when registered alongside the other 60 tools, every `mcp_gbrain_*` call fails with HTTP 400.

## Reproduction

1. Connect any agent (Claude/Anthropic, OpenAI Codex, etc.) to `gbrain serve` via MCP
2. Trigger any tool call (even `mcp_gbrain_get_stats`)
3. Observe:
   ```
   Error code: 400 — Invalid schema for function 'mcp_gbrain_extract_facts':
   In context=('properties', 'entity_hints'), array schema missing items.
   ```

## Root cause

`src/core/operations.ts:2437`:
```typescript
entity_hints: { type: 'array', description: 'Existing canonical entity slugs the agent has already resolved. Helps the extractor pick the right slug.' },
```

Missing `items: { type: 'string' }` (entity_hints should be `string[]` based on the handler that casts `Array.isArray(p.entity_hints) ? (p.entity_hints as string[])`).

## Fix

One-line patch:
```diff
- entity_hints: { type: 'array', description: 'Existing canonical entity slugs the agent has already resolved. Helps the extractor pick the right slug.' },
+ entity_hints: { type: 'array', items: { type: 'string' }, description: 'Existing canonical entity slugs the agent has already resolved. Helps the extractor pick the right slug.' },
```

## Preventive suggestion

Add CI check in `src/mcp/tool-defs.ts` validation:
```typescript
// In the converter, throw if type==='array' without items
if (def.type === 'array' && !def.items) {
  throw new Error(`Tool ${name} param ${paramName}: array missing items`);
}
```

## Environment

- gbrain v0.32.0
- Node via Bun 1.3.13
- Linux (Ubuntu 25.04 on Hostinger VPS)
- Consumer: Hermes Agent v0.13.0 via stdio MCP
- LLM: OpenAI GPT-5.4 via Codex backend (`chatgpt.com/backend-api/codex`)

## Audit

Confirmed via MCP introspection that this is the **only** tool with malformed array schema in v0.32.0 (61 tools total).

## Workaround for users

Until merged:
```bash
sed -i "s|entity_hints: { type: 'array', description:|entity_hints: { type: 'array', items: { type: 'string' }, description:|" \
  ~/gbrain/src/core/operations.ts
```

Happy to send a PR if useful.


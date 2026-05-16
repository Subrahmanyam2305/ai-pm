---
title: >-
  extract_facts.entity_hints: array schema missing items (rejected by strict
  JSON Schema validators)
type: issue
slug: issue-1042
createdAt: '2026-05-15T19:17:38Z'
number: 1042
state: open
labels: []
author: curtitoo
assignees: []
comments: 0
created_at: '2026-05-15T19:17:38Z'
url: 'https://github.com/garrytan/gbrain/issues/1042'
---
# extract_facts.entity_hints: array schema missing items (rejected by strict JSON Schema validators)

**State**: open | **Labels**: none
**Author**: curtitoo | **Comments**: 0

## Summary

The MCP tool `extract_facts` declares the parameter `entity_hints` as a JSON
Schema array without an `items` clause:

```ts
entity_hints: { type: 'array', description: '...' }
```

OpenAI's tool API and other strict JSON Schema validators reject any "array"
property that lacks an "items" definition. The full toolset upload fails with
HTTP 400, so every gbrain MCP tool (not just `extract_facts`) becomes
unreachable through that provider.

## Reproducer

Connect any client that uploads the gbrain MCP tool definitions to a strict-mode
provider (OpenAI Chat Completions / Responses API with tools, or an
OpenAI-compatible gateway with strict schema enforcement). The toolset upload
returns HTTP 400 with a message of the form:

```
Invalid schema for function 'extract_facts': In context=('properties', 'entity_hints'), array schema missing items.
```

No tool call is attempted. Other gbrain tools are not invokable through the
rejecting provider because the toolset upload fails as a whole.

## Expected

`extract_facts` can be uploaded and called through strict JSON Schema validators.

## Actual

Toolset upload fails with HTTP 400 due to the missing `items` clause on
`entity_hints`. Lenient providers silently accept the schema, which is why this
has gone unnoticed.

## Impact

- Affects gbrain users whose chat or agent layer routes through a strict-mode
  JSON Schema validator. OpenAI's first-party tool API and several
  OpenAI-compatible gateways enforce this.
- The failure mode is silent from gbrain's side — the toolset upload error is
  owned by the provider — so the downstream symptom is "the model never calls
  any gbrain tool."

## Root cause

`src/core/operations.ts:2699` declares `entity_hints` as
`{ type: 'array', description: ... }` with no `items`. The handler at line 2733
already treats the field as `string[]` via
`Array.isArray(p.entity_hints) ? (p.entity_hints as string[]) : undefined`, so
the runtime contract is unambiguous; only the schema is missing the declaration.

The sibling array param `pages_updated` at line 1888 demonstrates the canonical
pattern: `{ type: 'array', required: true, items: { type: 'string' } }`.

## Proposed fix

Add `items: { type: 'string' }` to `entity_hints`, matching the `pages_updated`
precedent. PR with a property-test guard follows.


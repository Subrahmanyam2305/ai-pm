---
title: >-
  MCP tool `extract_facts` has invalid JSON schema — array `entity_hints`
  missing items spec, fails OpenAI strict tool validation (HTTP 400)
type: issue
slug: issue-833
createdAt: '2026-05-10T21:29:51Z'
number: 833
state: open
labels: []
author: croneill-hackclaw
assignees: []
comments: 0
created_at: '2026-05-10T21:29:51Z'
url: 'https://github.com/garrytan/gbrain/issues/833'
---
# MCP tool `extract_facts` has invalid JSON schema — array `entity_hints` missing items spec, fails OpenAI strict tool validation (HTTP 400)

**State**: open | **Labels**: none
**Author**: croneill-hackclaw | **Comments**: 0

## Summary

When `gbrain serve` is connected as an MCP server to a client that uses OpenAI-compatible strict tool validation (Hermes Agent via OpenRouter → OpenAI/Azure in my case), every inference call fails with HTTP 400 because the `extract_facts` tool declares an array parameter (`entity_hints`) without specifying `items`.

## Error

Invalid schema for function 'mcp_gbrain_extract_facts': In context=('properties', 'entity_hints'), array schema missing items.

Provider returns:
{
"type": "invalid_request_error",
"param": "tools[20].parameters",
"code": "invalid_function_parameters"
}

## Environment

- gbrain version: 0.31.0
- Install path: `git clone + bun link`
- macOS: [your version, run `sw_vers -productVersion` to fill in]
- MCP client: Hermes Agent (Nous Research), latest as of 2026-05-10
- LLM provider in client: OpenRouter → openai/gpt-4.1-mini (Azure backend)

## Repro

1. Run `gbrain serve` in stdio mode
2. Connect from an MCP client that surfaces all gbrain tools to an OpenAI-compatible strict-mode endpoint
3. Send any user prompt → HTTP 400 from provider

## Workaround

Exclude the tool client-side:

```yaml
mcp_servers:
  gbrain:
    command: gbrain
    args: [serve]
    tools:
      exclude: [extract_facts]
```

Works fine after that. Other gbrain tools function correctly via MCP.

## Suggested fix

In the tool schema declaration for `extract_facts`, add `items` to the `entity_hints` array. Something like:

```json
"entity_hints": {
  "type": "array",
  "items": { "type": "string" }
}
```

Any other array parameters in the MCP tool surface should get the same audit since OpenAI's strict validation rejects all arrays without `items`.

Happy to help test a fix.



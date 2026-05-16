---
title: >-
  MCP tool log_ingest: array schema 'pages_updated' missing items (HTTP 400 from
  strict validators)
type: issue
slug: issue-1048
createdAt: '2026-05-15T21:29:46Z'
number: 1048
state: open
labels: []
author: DmitryBMsk
assignees: []
comments: 0
created_at: '2026-05-15T21:29:46Z'
url: 'https://github.com/garrytan/gbrain/issues/1048'
---
# MCP tool log_ingest: array schema 'pages_updated' missing items (HTTP 400 from strict validators)

**State**: open | **Labels**: none
**Author**: DmitryBMsk | **Comments**: 0

### Summary

The MCP tool `log_ingest` has an array property `pages_updated` without an `items` schema. OpenAI strict-mode tool validation (Codex backend, ChatGPT Responses API) rejects the whole request:

```
HTTP 400 — {"error":{"message":"Invalid schema for function 'mcp_gbrain_log_ingest': In context=('properties', 'pages_updated'), array schema missing items.","type":"invalid_request_error","param":"tools[31].parameters","code":"invalid_function_parameters"}}
```

Same root cause as #806, #831, #833, #911, #1042 (which all cover `extract_facts.entity_hints` — sibling tool).

### Repro

1. Connect gbrain MCP server to any agent that surfaces tools to OpenAI Codex backend (`gpt-5.5` via `responses.create` or `responses.stream` on `chatgpt.com/backend-api/codex/responses`)
2. The full tool list gets rejected — every chat turn fails with 400 until the tool is filtered out client-side or this schema fixed

### Fix

Add `items` schema to the `pages_updated` array. If items are page slugs/strings:

```json
"pages_updated": {
  "type": "array",
  "items": { "type": "string" }
}
```

If items are objects, define an explicit object schema.

### Workaround

Strip `log_ingest` (and `extract_facts` while it's also broken) from the tool list on the client side. I'm doing this in a Hermes Agent gateway hook: https://github.com/DmitryBMsk/hermes-agent-template/blob/main/hooks/codex-compat-patch/handler.py

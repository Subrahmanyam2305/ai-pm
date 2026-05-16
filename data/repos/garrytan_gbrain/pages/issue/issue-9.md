---
title: 'MCP server fails to connect: Schema is missing a method literal'
type: issue
slug: issue-9
createdAt: '2026-04-09T14:02:42Z'
number: 9
state: closed
labels: []
author: irresi
assignees: []
comments: 3
created_at: '2026-04-09T14:02:42Z'
closed_at: '2026-04-11T03:39:42Z'
url: 'https://github.com/garrytan/gbrain/issues/9'
---
# MCP server fails to connect: Schema is missing a method literal

**State**: closed | **Labels**: none
**Author**: irresi | **Comments**: 3

### Problem

The MCP server (`src/mcp/server.ts`) fails to establish a connection with MCP clients. When running `gbrain serve`, the server outputs `Schema is missing a method literal` and the connection drops immediately.

**Root cause:** `setRequestHandler` is called with raw string literals (`'tools/list'`, `'tools/call'`) cast via `as any`, instead of the Zod schema objects exported by `@modelcontextprotocol/sdk`. In SDK v1.29.0, this causes the handler registration to fail silently and the connection to close.

### Reproduction

```bash
# Start the MCP server
DATABASE_URL=<your_url> bun run src/cli.ts serve
# Output: "Schema is missing a method literal"

# Attempt to list tools via mcporter
mcporter list gbrain --schema
# Output: "Tools: <timed out> / Connection closed"
```

### Fix

Replace string literals with the SDK's typed request schemas:

```diff
+ import { ListToolsRequestSchema, CallToolRequestSchema } from '@modelcontextprotocol/sdk/types.js';

- server.setRequestHandler('tools/list' as any, async () => ({
+ server.setRequestHandler(ListToolsRequestSchema, async () => ({

- server.setRequestHandler('tools/call' as any, async (request: any) => {
+ server.setRequestHandler(CallToolRequestSchema, async (request: any) => {
```

After the fix, `mcporter list gbrain --schema` returns all 30 tools and `mcporter call gbrain.get_stats` works correctly.

### Additional findings

While testing the MCP server fix, I also found two openclaw integration issues:

1. **`openclaw plugins install` fails** — `package.json` is missing `openclaw.extensions`, so the CLI treats it as an invalid native plugin instead of recognizing `openclaw.plugin.json`. The [Plugin Bundles docs](https://docs.openclaw.ai/plugins/bundles) say `openclaw.plugin.json` should be detected as native, but the installer checks `package.json` first and errors out. This may require either adding `openclaw.extensions` to `package.json` or filing upstream with openclaw.

2. **`test/e2e/skills.test.ts` uses `openclaw -p`** — This flag no longer exists in openclaw 2026.4.x. The current equivalent is `openclaw agent --local -m`. This change is not backward compatible with older openclaw versions, so the minimum supported version needs to be decided (noting `package.json` already declares `"pluginApi": ">=2026.4.0"`).

### Environment

- gbrain v0.3.0
- `@modelcontextprotocol/sdk` v1.29.0
- openclaw 2026.4.9
- macOS, Bun 1.3.11

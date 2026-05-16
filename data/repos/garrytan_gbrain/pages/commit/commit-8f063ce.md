---
title: 'feat: remote MCP server via Supabase Edge Functions'
type: commit
slug: commit-8f063ce
createdAt: '2026-04-10T17:46:16Z'
sha: 8f063ce10c6c985c1225711b84553ce3083dbeb8
short_sha: 8f063ce
author: garrytan
date: '2026-04-10T17:46:16Z'
message: >-
  feat: remote MCP server via Supabase Edge Functions


  Deploy GBrain as a serverless remote MCP endpoint on your existing Supabase

  instance. One brain, accessible from Claude Desktop, Claude Code, Cowork,

  Perplexity Computer, and any MCP client. Zero new infrastructure.


  New files:

  - supabase/functions/gbrain-mcp/index.ts — Edge Function with Hono + MCP SDK

  - supabase/functions/gbrain-mcp/deno.json — Deno import map

  - src/edge-entry.ts — curated bundle entry point (excludes fs-dependent
  modules)

  - src/commands/auth.ts — standalone token management (create/list/revoke/test)

  - scripts/deploy-remote.sh — one-script deployment

  - .env.production.example — 3-value config template


  Changes:

  - config.ts: lazy-evaluate CONFIG_DIR (no homedir() at module scope)

  - schema.sql: add access_tokens + mcp_request_log tables

  - package.json: add build:edge script


  Auth: bearer tokens via access_tokens table (SHA-256 hashed, per-client,
  revocable)

  Transport: WebStandardStreamableHTTPServerTransport (stateless, Streamable
  HTTP)

  Health: /health endpoint (unauth: 200/503, auth: postgres/pgvector/openai
  checks)

  Excluded from remote: sync_brain, file_upload (may exceed 60s timeout)


  Setup: clone, fill .env.production, run scripts/deploy-remote.sh, create
  token, done.


  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/8f063ce10c6c985c1225711b84553ce3083dbeb8
---
# feat: remote MCP server via Supabase Edge Functions

**Author**: Garry Tan
**Date**: 2026-04-10T17:46:16Z
**SHA**: 8f063ce10c6c985c1225711b84553ce3083dbeb8


Deploy GBrain as a serverless remote MCP endpoint on your existing Supabase
instance. One brain, accessible from Claude Desktop, Claude Code, Cowork,
Perplexity Computer, and any MCP client. Zero new infrastructure.

New files:
- supabase/functions/gbrain-mcp/index.ts — Edge Function with Hono + MCP SDK
- supabase/functions/gbrain-mcp/deno.json — Deno import map
- src/edge-entry.ts — curated bundle entry point (excludes fs-dependent modules)
- src/commands/auth.ts — standalone token management (create/list/revoke/test)
- scripts/deploy-remote.sh — one-script deployment
- .env.production.example — 3-value config template

Changes:
- config.ts: lazy-evaluate CONFIG_DIR (no homedir() at module scope)
- schema.sql: add access_tokens + mcp_request_log tables
- package.json: add build:edge script

Auth: bearer tokens via access_tokens table (SHA-256 hashed, per-client, revocable)
Transport: WebStandardStreamableHTTPServerTransport (stateless, Streamable HTTP)
Health: /health endpoint (unauth: 200/503, auth: postgres/pgvector/openai checks)
Excluded from remote: sync_brain, file_upload (may exceed 60s timeout)

Setup: clone, fill .env.production, run scripts/deploy-remote.sh, create token, done.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

---
title: >-
  auth: CLI register-client hardcodes empty redirect_uris regardless of
  --redirect-uri input
type: issue
slug: issue-1038
createdAt: '2026-05-15T17:27:12Z'
number: 1038
state: open
labels: []
author: dcarolan1
assignees: []
comments: 0
created_at: '2026-05-15T17:27:12Z'
url: 'https://github.com/garrytan/gbrain/issues/1038'
---
# auth: CLI register-client hardcodes empty redirect_uris regardless of --redirect-uri input

**State**: open | **Labels**: none
**Author**: dcarolan1 | **Comments**: 0

Affected version 
gbrain 0.33.1.1 — HEAD cb8d6d8 (fix(sync): raise maxBuffer to 100 MiB to prevent silent ENOBUFS crash (#982),
2026-05-13) 
Steps to reproduce 
gbrain auth register-client \
--name foo \
--grants authorization_code \
--scopes read \
--redirect-uri https://example.com/cb
 Then list the registered client and inspect its redirect_uris: 
psql "$DATABASE_URL" -c "SELECT name, redirect_uris FROM oauth_clients WHERE name='foo';"

Expected behavior 
redirect_uris is ["https://example.com/cb"] — i.e., the value passed via --redirect-uri is forwarded into the underlying
provider.registerClientManual() call. 
Actual behavior 
redirect_uris is [] (empty array). The CLI silently discards --redirect-uri arguments. Any subsequent OAuth authorization_code flow
against this client fails because the IdP can’t match the incoming redirect_uri to the empty registered list. 
Code reference 
src/commands/auth.ts:344-346 — the CLI helper around registerClientManual passes a literal [] as the fourth positional argument instead
of parsing --redirect-uri from args: 
const { clientId, clientSecret } = await provider.registerClientManual(
name, grantTypes, scopes, [], // ← line 345: empty array hardcoded
);
 The function signature registerClientManual(name, grantTypes, scopes, redirectUris) accepts a fourth argument; the CLI never
assembles it from input. 
Workaround 
Bypass the CLI and call GBrainOAuthProvider.registerClientManual() directly via a one-off Bun script that includes the redirect URIs: 
// /tmp/phase2-register-coworker.ts
import { withConfiguredSql } from '../path/to/db-helper.ts';
import { GBrainOAuthProvider } from '../core/oauth-provider.ts';
 await withConfiguredSql(async (sql) => {
const provider = new GBrainOAuthProvider({ sql });
const { clientId, clientSecret } = await provider.registerClientManual(
'coworker',
['authorization_code'],
'read',
['https://claude.ai/oauth/callback'], // ← the value the CLI silently dropped
);
console.log({ clientId, clientSecret });
});
 Used Day 19 (2026-05-14) during MCP bridge stand-up to register the chat-Claude Cowork connector OAuth client. 
Severity / impact 
Functional blocker for any client requiring authorization_code flow registration via the CLI. Affects all use cases where end-users (not just
operators with DB access) need to register browser-based OAuth clients — Claude.ai connector setup, third-party MCP integrations, web-based Cowork
patterns. The CLI is the documented entry point per INSTALL_FOR_AGENTS.md; the silent drop forces every operator to hand-write a Bun script to
bypass it.Suggested fix 
Parse --redirect-uri (repeatable) from args in register-client and forward to the fourth positional. One-line addition to the existing parsing
block above line 344

---
title: >-
  OAuth 2.1 token exchange always fails: getClient returns client_secret_hash
  where SDK expects plaintext
type: issue
slug: issue-781
createdAt: '2026-05-09T13:08:21Z'
number: 781
state: open
labels: []
author: Mustavo
assignees: []
comments: 0
created_at: '2026-05-09T13:08:21Z'
url: 'https://github.com/garrytan/gbrain/issues/781'
---
# OAuth 2.1 token exchange always fails: getClient returns client_secret_hash where SDK expects plaintext

**State**: open | **Labels**: none
**Author**: Mustavo | **Comments**: 0

## Summary

OAuth 2.1 token exchange always fails with `invalid_client` because `GBrainClientsStore.getClient` returns `client_secret_hash` in the `client_secret` field. The MCP SDK's `authenticateClient` middleware compares the stored `client.client_secret` to the incoming `client_secret` via plain string equality (`!==`). Hash never equals plaintext, so every confidential-client token request fails before reaching `exchangeAuthorizationCode`.

Net effect: any MCP client that uses the standard authorization-code grant (claude.ai web/iOS custom connectors, Anthropic's hosted connector backend, anything wired through `mcpAuthRouter` from the SDK) cannot complete OAuth against gbrain. Only the legacy bearer path and `client_credentials` clients with `token_endpoint_auth_method=none` work.

## Reproduction

1. `gbrain serve --http --port 8090 --public-url https://your-host --enable-dcr`
2. Add the URL as a custom connector in claude.ai web (or any DCR-capable client that uses `client_secret_post`).
3. Browser flow completes consent, the client receives an auth code and POSTs to `/token`.
4. Client sees `invalid_client` (or whatever the SDK's `InvalidClientError` translates to upstream).
5. Inspect database:
   - `oauth_clients`: rows present (DCR succeeded)
   - `oauth_codes`: rows present (authorize succeeded)
   - `oauth_tokens`: **empty** (token endpoint never issued anything)

## Evidence from the SDK

```js
// node_modules/@modelcontextprotocol/sdk/dist/cjs/server/auth/middleware/clientAuth.js:45-50
if (client.client_secret) {
    if (!client_secret) {
        throw new InvalidClientError('Client missing client_secret');
    }
    if (client.client_secret !== client_secret) {
        throw new InvalidClientError('Invalid client_secret');
    }
```

Plain string equality. No hashing.

## Root cause in gbrain

```ts
// src/core/oauth-provider.ts:134-153 (v0.30.0)
async getClient(clientId: string): Promise<OAuthClientInformationFull | undefined> {
    const rows = await this.sql`
      SELECT client_id, client_secret_hash, ...
      FROM oauth_clients WHERE client_id = ${clientId}
    `;
    ...
    return {
      client_id: r.client_id as string,
      client_secret: r.client_secret_hash as string | undefined,  // <-- bug
      ...
    };
}
```

`registerClient` correctly stores `hashToken(clientSecret)` in `client_secret_hash`, but `getClient` returns that hash where the SDK expects the plaintext value it'll string-compare against.

## Suggested fixes

Three options, depending on the security stance:

1. **Override `authenticateClient`**: provide a custom middleware that hashes the incoming `client_secret` with the same `hashToken` before comparing to the stored hash. Keeps secrets hashed at rest. Requires intercepting `mcpAuthRouter` to swap the middleware.

2. **Store plaintext under encryption**: keep `client_secret_hash` for verification *and* add `client_secret_encrypted` (e.g. AES-GCM with a key from env) so `getClient` can decrypt and return plaintext to the SDK. Heavier, more secure than option 3.

3. **Store plaintext directly**: drop the hashing column and store the raw secret. Simplest; matches what the upstream SDK appears to assume. Acceptable if the database is treated as a secret-bearing store (which it already is for tokens, refresh tokens, etc).

The MCP SDK's [`authenticateClient` docs](https://github.com/modelcontextprotocol/typescript-sdk) seem to assume option 3 (the SDK never hashes), which is why upstream provider implementations (the in-memory examples) use plaintext.

## Confirmed working: legacy bearer path

`gbrain auth create <name>` plus `Authorization: Bearer <token>` works correctly via `verifyAccessToken` (which uses `hashToken` properly). So all `gbrain auth test` runs pass and Claude Desktop with bearer auth is fully functional. Only the OAuth 2.1 confidential-client path is broken.

## Environment

- gbrain v0.30.0 (commit `1399e51`)
- @modelcontextprotocol/sdk: bundled version
- Server reachable at `https://brain.taussig.ai/mcp`, OAuth metadata at `/.well-known/oauth-authorization-server`, resource metadata at `/.well-known/oauth-protected-resource`
- Engine: postgres (Supabase)
- Tested clients: claude.ai web (`Claude` client_name, `https://claude.ai/api/mcp/auth_callback` redirect_uri, `client_secret_post` auth method) and `mcp-remote@0.1.37` (`MCP CLI Proxy`, `none` auth method — ironically works through DCR but trips a separate mcp-remote bug at code-exchange time)

Happy to PR option 1 or 3 if there's appetite — wanted to file the diagnostic first.


---
title: >-
  OAuth authorization_code grant always returns invalid_client (SDK middleware
  vs hashed secret column)
type: issue
slug: issue-869
createdAt: '2026-05-11T13:40:12Z'
number: 869
state: closed
labels: []
author: Zee-Cleanroom
assignees: []
comments: 0
created_at: '2026-05-11T13:40:12Z'
closed_at: '2026-05-11T15:22:09Z'
url: 'https://github.com/garrytan/gbrain/issues/869'
---
# OAuth authorization_code grant always returns invalid_client (SDK middleware vs hashed secret column)

**State**: closed | **Labels**: none
**Author**: Zee-Cleanroom | **Comments**: 0

# Draft GitHub issue — file at github.com/garrytan/gbrain/issues/new

**To file:** `gh issue create --repo garrytan/gbrain --title "<title>" --body-file <this file's path>`

(Or paste the body via the GitHub web UI. Title suggestion below the rule.)

---

**Title:** `OAuth authorization_code grant always returns invalid_client (SDK middleware vs hashed secret column)`

---

## Summary

`gbrain serve --http` rejects every `authorization_code` exchange with `{"error":"invalid_client","error_description":"Invalid client_secret"}`, even when the client sends the exact correct plaintext secret. `client_credentials` exchanges with the same client and secret succeed.

Root cause: `GBrainOAuthProvider.getClient()` populates the SDK's `OAuthClientInformationFull.client_secret` field with the SHA-256 hash from the `oauth_clients.client_secret_hash` column. The MCP SDK's `authenticateClient` middleware (used on every grant **except** the custom `client_credentials` handler) does a plaintext string comparison against that field, which never matches the plaintext the client sends.

Reproducible against any confidential client. Affects every OAuth client trying to connect Claude Desktop, ChatGPT, or any other authorization_code + PKCE flow.

## Repro (1 minute)

```bash
# 1. Register a client (gives you a plaintext client_secret).
gbrain auth register-client test-client --grant-types authorization_code,client_credentials,refresh_token --scopes "read write"

# 2. Generate PKCE pair.
VERIFIER=$(python3 -c "import secrets;print(secrets.token_urlsafe(64)[:96])")
CHALLENGE=$(python3 -c "import hashlib,base64,sys;v=sys.argv[1];print(base64.urlsafe_b64encode(hashlib.sha256(v.encode()).digest()).rstrip(b'=').decode())" "$VERIFIER")

# 3. Get an auth code.
curl -s -i "http://localhost:3131/authorize?response_type=code&client_id=$CID&redirect_uri=$REDIRECT&code_challenge=$CHALLENGE&code_challenge_method=S256&state=t&scope=read+write"
# → 302 Location: $REDIRECT?code=gbrain_code_...

# 4. Exchange (fails).
curl -s -X POST http://localhost:3131/token \
  --data-urlencode "grant_type=authorization_code" \
  --data-urlencode "code=gbrain_code_..." \
  --data-urlencode "redirect_uri=$REDIRECT" \
  --data-urlencode "client_id=$CID" \
  --data-urlencode "client_secret=$CSECRET" \
  --data-urlencode "code_verifier=$VERIFIER"
# → HTTP 400 {"error":"invalid_client","error_description":"Invalid client_secret"}

# 5. But client_credentials with the same secret works.
curl -s -X POST http://localhost:3131/token \
  --data-urlencode "grant_type=client_credentials" \
  --data-urlencode "client_id=$CID" \
  --data-urlencode "client_secret=$CSECRET"
# → 200 {"access_token":"gbrain_at_...",...}
```

## Root cause (verbatim from source)

`src/core/oauth-provider.ts:133-149` — `getClient` returns the hash in the `client_secret` field:

```ts
async getClient(clientId: string): Promise<OAuthClientInformationFull | undefined> {
  const rows = await this.sql`
    SELECT client_id, client_secret_hash, client_name, redirect_uris,
           grant_types, scope, token_endpoint_auth_method,
           client_id_issued_at, client_secret_expires_at
    FROM oauth_clients WHERE client_id = ${clientId}
  `;
  if (rows.length === 0) return undefined;
  const r = rows[0]!;
  return {
    client_id: r.client_id as string,
    client_secret: r.client_secret_hash as string | undefined,  // ← hash, not plaintext
    ...
  };
}
```

`@modelcontextprotocol/sdk/.../middleware/clientAuth.js` — does plaintext compare:

```js
if (client.client_secret) {
    if (!client_secret) {
        throw new InvalidClientError('Client secret is required');
    }
    if (client.client_secret !== client_secret) {     // ← hex hash ≠ plaintext, always throws
        throw new InvalidClientError('Invalid client_secret');
    }
    ...
}
```

`client_credentials` is unaffected because gbrain's custom handler at `src/commands/serve-http.ts:261-279` intercepts that grant and hashes the incoming secret before comparing to `client_secret_hash` itself. The bug is exposed only when the SDK's middleware path is reached (everything except `client_credentials`).

## Why this matters

Every authorization_code + PKCE client breaks against a confidential gbrain OAuth client. This is the canonical flow for:
- Claude Desktop's Settings → Connectors
- ChatGPT custom GPT connectors
- Cursor / Windsurf / any browser-OAuth MCP client

Workaround: convert the client to public (`token_endpoint_auth_method='none'`, `client_secret_hash=NULL`) so the SDK middleware skips the check entirely. That's arguably the right posture for MCP clients per the spec, but it shouldn't be the only workable posture — confidential clients should work too, and there's nothing in `gbrain auth register-client`'s docs that tells users to register clients as public for browser-OAuth flows.

## Suggested fixes (any of these, happy to PR)

1. **In gbrain — verify in `getClient`'s caller side.** Add a `verifyClientSecret(clientId, plaintext): Promise<boolean>` method on `GBrainOAuthProvider`, plug it into the SDK via a custom middleware wired before `mcpAuthRouter`, and stop returning the hash in the SDK's `client_secret` field. Cleanest.
2. **In gbrain — return a sentinel in `client_secret`** that signals "compare via custom path." Pass `client_secret: '__verified_externally__'` and override the SDK's middleware to delegate verification to gbrain. Hackier.
3. **Fix the SDK** to call a separate `verifyClientSecret` hook instead of doing direct equality on `client.client_secret`. Probably the right long-term shape but requires a separate PR upstream of gbrain.

## Additional observation (separate but related)

`/.well-known/oauth-protected-resource/mcp` returns 404. Per RFC 9728, when the protected resource is at `<server>/mcp`, the discovery URL should be `<server>/.well-known/oauth-protected-resource/mcp` (resource path appended). Clients fall back to `/.well-known/oauth-protected-resource` (no suffix) which gbrain serves, so it's not blocking, but worth tightening for spec compliance.

## Environment

- gbrain v0.32.0 (master HEAD as of 2026-05-10)
- Postgres engine (Supabase 17.6.1)
- Reproduced on both Bun-on-Linux (Railway deploy) and Bun-on-Windows (local)


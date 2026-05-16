---
title: >-
  v0.28.6 OAuth /token always returns "Invalid client_secret" with --enable-dcr
  (DCR completely broken)
type: issue
slug: issue-720
createdAt: '2026-05-07T19:03:09Z'
number: 720
state: open
labels: []
author: gorlitskygroup-png
assignees: []
comments: 0
created_at: '2026-05-07T19:03:09Z'
url: 'https://github.com/garrytan/gbrain/issues/720'
---
# v0.28.6 OAuth /token always returns "Invalid client_secret" with --enable-dcr (DCR completely broken)

**State**: open | **Labels**: none
**Author**: gorlitskygroup-png | **Comments**: 0

## Summary

When `gbrain serve --http --enable-dcr` is used, **every** OAuth `authorization_code` token exchange fails with `invalid_client / Invalid client_secret`, including for clients that just successfully registered via `/register` and immediately used the returned secret. Same affects `refresh_token` grant. This makes DCR-based MCP clients (Claude.ai, etc.) completely unable to connect.

## Root cause

Two interacting code paths:

1. **`src/core/oauth-provider.ts:145`** — `GBrainClientsStore.getClient()` returns the SHA-256 hash in the `client_secret` field:
   ```ts
   client_secret: r.client_secret_hash as string | undefined,
   ```

2. **`@modelcontextprotocol/sdk/././middleware/clientAuth.js:23`** does plain string compare.

The plaintext secret from the request can never `===` the SHA-256 hex digest returned by `getClient()`. 

## Workaround (one-line middleware patch)

```ts
app.post('/token', express.urlencoded({ extended: false }), (req, _res, next) => {
  const grant = req.body?.grant_type;
  if ((grant === 'authorization_code' || grant === 'refresh_token') && typeof req.body?.client_secret === 'string') {
    req.body.client_secret = createHash('sha256').update(req.body.client_secret).digest('hex');
  }
  next();
});
```

Verified against Claude.ai's connector flow. Happy to send a PR.

---
title: >-
  admin: dashboard at :3131/admin does not expose redirect_uris field for OAuth
  client registration
type: issue
slug: issue-1036
createdAt: '2026-05-15T17:24:26Z'
number: 1036
state: open
labels: []
author: dcarolan1
assignees: []
comments: 0
created_at: '2026-05-15T17:24:26Z'
url: 'https://github.com/garrytan/gbrain/issues/1036'
---
# admin: dashboard at :3131/admin does not expose redirect_uris field for OAuth client registration

**State**: open | **Labels**: none
**Author**: dcarolan1 | **Comments**: 0

Affected version 
gbrain 0.33.1.1 — HEAD cb8d6d8 
Steps to reproduce 
Stand up a gbrain serve --http --port 3131 instance with admin enabled
Navigate to https://<host>:3131/admin in a browser
Open the OAuth client registration form 
Expected behavior 
The form includes a redirect_uris field (text input, comma-separated or one-per-line), required for authorization_code flow clients, optional
otherwise. Per the OAuth 2.1 spec, authorization_code clients without registered redirect_uris are non-functional for browser flows. 
Actual behavior 
The form omits redirect_uris entirely. Submitting the form registers the client with redirect_uris = [], and any subsequent
authorization_code request from that client fails at the redirect_uri match step in the IdP. 
Workaround 
Skip the admin UI entirely. Register clients via: - The CLI (gbrain auth register-client) — but the CLI has its own redirect_uris bug, see issue
[#XXX-bug-1] (auth: CLI register-client hardcodes empty redirect_uris regardless of --redirect-uri input) - A direct Bun
script invoking GBrainOAuthProvider.registerClientManual() with the four-argument form including redirect_uris 
Used the Bun-script workaround Day 19 (2026-05-14) during MCP bridge stand-up. Both workarounds bypass the admin UI; neither is acceptable for
self-service OAuth client onboarding by non-operators. 
Severity / impact 
Functional blocker for production OAuth client onboarding via the admin UI. 
The admin UI is the documented self-service path for non-operator users
Both fallback paths (CLI + direct API) have their own gaps; CLI is broken (issue 1), direct API requires DB access
Forces every OAuth client setup through an operator-with-DB-access workflow, defeating the purpose of an admin UI 
Suggested fix 
Add a redirect_uris field to the admin OAuth client registration form (text input, one URI per line or comma-separated), validated against URL
syntax, forwarded to provider.registerClientManual()’s fourth argument. 
Related 
See issue [#XXX-bug-1] for the matching CLI bug — they share the same redirect_uris plumbing gap and may share a fix.

---
title: >-
  Admin dashboard "Live Activity" panel stuck on "connecting…" when serving via
  reverse proxy — SSE EventSource missing withCredentials
type: issue
slug: issue-912
createdAt: '2026-05-12T10:35:58Z'
number: 912
state: open
labels: []
author: flamerged
assignees: []
comments: 0
created_at: '2026-05-12T10:35:58Z'
url: 'https://github.com/garrytan/gbrain/issues/912'
---
# Admin dashboard "Live Activity" panel stuck on "connecting…" when serving via reverse proxy — SSE EventSource missing withCredentials

**State**: open | **Labels**: none
**Author**: flamerged | **Comments**: 0

## Summary

The admin dashboard's "Live Activity" panel cannot establish its SSE connection when GBrain is served behind a reverse proxy on the same hostname. The `EventSource` is constructed without `withCredentials: true`, so the browser refuses to send the `gbrain_admin` session cookie on the SSE request, and `/admin/events` returns 401 (followed by `ERR_INCOMPLETE_CHUNKED_ENCODING` in the browser console).

## Environment

- GBrain v0.31.10 (HTTP MCP mode)
- Running in Docker (custom Dockerfile, Bun runtime)
- Reverse proxy: nginx-proxy-manager → `gbrain:3131`
- Public hostname: `http://gbrain.sentinel` (tailnet-internal, HTTP only — Issuer remains the default `http://localhost:3131`)
- Browser: Chrome 148 on macOS

## Reproduction

1. Deploy GBrain in HTTP mode behind any reverse proxy at `http://<hostname>/admin/`
2. Log in successfully at `/admin/` with the bootstrap admin token
3. Dashboard loads; counters populate via `/admin/api/stats` and `/admin/api/health-indicators` (cookie sent, 200 / 304 returned)
4. Live Activity panel shows "● connecting..." indefinitely

## Server-side observations

NPM access logs:

```
GET /admin/api/stats              200 / 304   cookie: gbrain_admin=...
GET /admin/api/health-indicators  200 / 304   cookie: gbrain_admin=...
GET /admin/events                 401          (no cookie header on request)
```

Browser devtools console:

```
admin/events:1  Failed to load resource: net::ERR_INCOMPLETE_CHUNKED_ENCODING
```

## Root cause

In the admin SPA bundle (`admin/dist/assets/index-*.js`):

```js
new EventSource("/admin/events")
```

Per the [HTML Living Standard](https://html.spec.whatwg.org/multipage/server-sent-events.html#eventsource), `EventSource` defaults to `withCredentials = false`, which sets `credentials = "same-origin"` on the underlying fetch. This blocks cookies on requests going through reverse-proxy chains, even on the same host as observed by the browser — most reproducibly when:

- The cookie has `Secure` flag but the request hits an HTTP scheme
- The cookie has `SameSite: Strict` (which `adminCookie()` sets)

`/admin/login` server-side sets the cookie via `res.cookie('gbrain_admin', sessionId, adminCookie(req, 24 * 60 * 60 * 1000))` with `sameSite: 'strict'`. Regular `fetch()` calls from the SPA correctly inherit credentials via the browser's same-origin rules. `EventSource` does not, by default.

## Suggested fix

Change the EventSource constructor in the admin SPA from:

```js
new EventSource("/admin/events")
```

to:

```js
new EventSource("/admin/events", { withCredentials: true })
```

Purely client-side; the server already correctly authenticates cookies on the receiving side via `requireAdmin` middleware. No server change needed.

## Workarounds attempted

- Adding `proxy_buffering off`, `chunked_transfer_encoding off`, `proxy_read_timeout 24h`, `proxy_set_header Connection ""` to the nginx location block — addresses the `ERR_INCOMPLETE_CHUNKED_ENCODING` but the underlying 401 remains because the cookie never reaches the server
- Modifying cookie `sameSite` or `secure` from `'strict'` to `'lax'` or `false` would require patching server source
- Patching the SPA bundle directly works but gets clobbered on every container rebuild

## References

- Cookie config: `src/commands/serve-http.ts` `adminCookie()` function
- Auth middleware: `src/commands/serve-http.ts` `requireAdmin()`
- SSE handler: `src/commands/serve-http.ts` `app.get('/admin/events', requireAdmin, ...)`
- SPA source: `admin/src/.../*.tsx` — wherever the dashboard's Live Activity hook is implemented
- Spec: https://html.spec.whatwg.org/multipage/server-sent-events.html#dom-eventsource


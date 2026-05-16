---
title: 'RFC: self-hosted shared GBrain readiness for multi-agent use'
type: issue
slug: issue-1001
createdAt: '2026-05-14T23:12:44Z'
number: 1001
state: open
labels: []
author: flamerged
assignees: []
comments: 0
created_at: '2026-05-14T23:12:44Z'
url: 'https://github.com/garrytan/gbrain/issues/1001'
---
# RFC: self-hosted shared GBrain readiness for multi-agent use

**State**: open | **Labels**: none
**Author**: flamerged | **Comments**: 0

I’m looking at GBrain as a self-hosted shared brain: one server-hosted GBrain instance used by multiple agents from different environments over HTTP MCP/OAuth.

This is not asking GBrain to become a managed service or move away from local-first. The question is narrower:

What is already solid for self-hosted shared use, what is still local-first by design, what is contradictory in the docs/code, and what small improvements would make the hosted path easier to operate safely?

## What already seems in place

GBrain already has a lot of the necessary foundation:

- `gbrain serve --http` exposes remote MCP over HTTP.
- OAuth 2.1 support exists: client credentials, auth-code + PKCE, refresh tokens, optional DCR.
- `--public-url` exists so the issuer matches the public reverse-proxy/tunnel URL.
- The admin dashboard exists for client registration, request logs, activity, and health.
- Operations have scopes such as `read`, `write`, `admin`, `sources_admin`, `users_admin`.
- `localOnly` exists for operations that should not cross the remote boundary.
- Thin-client mode exists via `gbrain init --mcp-only` and `remote_mcp`.
- Topology docs already describe a cross-machine brain host with remote agents.
- Multi-source brains exist through `source_id`, source federation, and source-scoped rows.
- Request logging includes client identity, operation, latency, status, and redacted params by default.

So the core answer seems to be: yes, GBrain can already be hosted and consumed remotely.

## What seems rough or incomplete

### 1. Per-agent isolation is not fully connected

This is already covered well in #960.

The hosted/multi-agent story needs a way to bind an OAuth client to a default source/workspace/project. The code already has hints of this shape: HTTP dispatch tries to read `authInfo.sourceId`, and operations can receive `ctx.sourceId`, but OAuth clients do not appear to persist or populate that field yet.

For a self-hosted multi-agent setup, the desired behavior is probably:

- agent/client A sees its own source plus federated/shared sources
- agent/client B sees its own source plus federated/shared sources
- admin clients can see/manage everything
- isolated sources do not leak into normal search/query for other clients

Related: #960.

### 2. Hosted docs contradict themselves around `localOnly`

`docs/mcp/DEPLOY.md` says remote HTTP rejects `sync_brain`, `file_upload`, `file_list`, and `file_url` as `localOnly`.

Later in the same doc it says all operations are available remotely, including `sync_brain` and `file_upload`.

The source appears to agree with the first statement: `serve-http.ts` filters operations with `operations.filter(op => !op.localOnly)`.

This is worth cleaning up because it directly affects self-hosted expectations.

### 3. Hosted vs local command parity is unclear

Thin-client mode intentionally refuses a number of commands that require the host’s local engine or filesystem: `sync`, `embed`, `extract`, `migrate`, `apply-migrations`, `sources`, `files`, some code lookup commands, etc.

That is probably correct, but the product boundary could be clearer:

- what should always run on the host?
- what should route over remote MCP?
- what should never be remote?
- what is planned for parity later?

A hosted operator needs this as a matrix, not scattered command errors.

### 4. Reverse proxy / production deployment guidance is partial

There are docs for ngrok/tunnels and remote MCP, but a self-hosted server setup would benefit from one blessed production recipe:

- systemd service
- Docker or compose example
- Caddy/nginx reverse proxy config
- TLS expectations
- `--public-url`
- backup/restore
- health checks
- log retention
- upgrade/migration flow
- recommended Postgres/Supabase/self-hosted Postgres posture

Related: #912 shows at least one reverse-proxy/admin-dashboard edge case.

### 5. Security docs may describe the older HTTP transport more than the OAuth server

`SECURITY.md` documents env vars like `GBRAIN_HTTP_CORS_ORIGIN`, `GBRAIN_HTTP_RATE_LIMIT_IP`, `GBRAIN_HTTP_RATE_LIMIT_TOKEN`, and `GBRAIN_HTTP_TRUST_PROXY`.

But the current OAuth `serve-http.ts` path appears to use open `cors()` on OAuth/MCP routes, Express rate limiting mainly on `/token` and admin magic links, and `app.set('trust proxy', 'loopback')`.

Maybe I’m reading this wrong, but for hosted deployments it would help to clarify which hardening knobs apply to the current OAuth HTTP server versus the older legacy bearer transport.

### 6. OAuth correctness still has active hosted-impacting issues

There are open issues around OAuth behavior that matter more for hosted deployments than local use:

- #803 auth-code client secret comparison issue
- #935 invalid bearer token returning 500 instead of 401
- related OAuth/bearer issues visible in the tracker

A self-hosted readiness doc could link these as known blockers/footguns by client type.

### 7. Destructive MCP operations may need a hosted policy story

Scopes help, but a shared hosted brain may still need operational guardrails:

- hide destructive tools from normal agents
- require approval for deletes/reverts
- rate limit writes per client
- set per-client operation allowlists
- inspect recent write activity by client/source

Related: #84.

## Hosted vs local gap summary

| Area | Local GBrain | Hosted/shared GBrain |
|---|---|---|
| Auth | OS/user boundary | OAuth clients, scopes, tokens |
| Filesystem access | direct local access | should be blocked or host-mediated |
| Sync/import | local command | host-side job or remote trigger |
| Source selection | cwd/env/dotfile/default | should be per-client/default-source aware |
| Admin | local operator | dashboard/API/reverse proxy/health checks |
| Safety | user sees local command | agents can call tools repeatedly/remotely |
| Observability | terminal output | request logs, client logs, health, traces |
| Backups | local file/Supabase | explicit production runbook needed |

## Possible improvements

1. Land per-OAuth-client source scoping, likely via #960.
2. Add a hosted/local capability matrix to the docs.
3. Fix the `DEPLOY.md` contradiction around `localOnly`.
4. Clarify which `SECURITY.md` hardening knobs apply to `serve-http.ts`.
5. Add a blessed self-hosted deployment guide: systemd + Docker/Compose + Caddy/nginx + backups.
6. Add explicit host-side workflows for thin clients: trigger sync/import/extract/embed as jobs where safe.
7. Add optional per-client operation allowlists or tool-domain filtering.
8. Add better admin observability for client/source activity.
9. Link known OAuth/proxy issues from the deploy guide until resolved.

## Open questions

- Is “self-hosted shared brain for many agents” an intended first-class deployment shape?
- Should source scoping be the main isolation primitive, or should there be a separate workspace/project/tenant abstraction?
- Should hosted deployments prefer Postgres/Supabase over PGLite, even though HTTP OAuth works with PGLite?
- Should destructive tools be controlled by scopes only, or also by per-client policy/allowlists?
- Should thin clients eventually route more CLI commands over MCP, or is host-only the intended boundary?
- Should GBrain ship an official Docker/systemd deployment target, or keep that in docs only?

## Related issues

- #960 — Per-OAuth-client source scoping for multi-agent isolation
- #976 — Memory as a coherent operation surface / hosted gbrain.io context
- #84 — Policy enforcement for destructive MCP tools
- #912 — Admin dashboard SSE behind reverse proxy
- #935 — Invalid bearer token returns 500 instead of 401
- #803 — OAuth auth-code client secret compare issue


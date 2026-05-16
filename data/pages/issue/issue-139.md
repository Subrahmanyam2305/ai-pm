---
title: '[High] Arbitrary local file read via file_upload path parameter'
type: issue
slug: issue-139
createdAt: '2026-04-15T21:16:05Z'
number: 139
state: closed
labels: []
author: Hybirdss
assignees: []
comments: 0
created_at: '2026-04-15T21:16:05Z'
closed_at: '2026-04-17T06:03:16Z'
url: 'https://github.com/garrytan/gbrain/issues/139'
---
# [High] Arbitrary local file read via file_upload path parameter

**State**: closed | **Labels**: none
**Author**: Hybirdss | **Comments**: 0

## Summary

The `file_upload` MCP operation passes its caller-supplied `path` parameter
directly to `statSync` and `readFileSync` with no containment check,
brain-root allowlist, or path normalization. An authenticated MCP caller —
including a prompt-injected Claude Code / Cursor / Windsurf session — can
read any file the gbrain process can access on the host, and if a storage
backend is configured, the content is then uploaded there.

```typescript
// src/core/operations.ts:579-585 (file_upload handler)
const filePath = p.path as string;           // attacker-supplied, no validation
const pageSlug = (p.page_slug as string) || null;
const stat = statSync(filePath);              // any host-readable path
const content = readFileSync(filePath);      // contents now in process memory
const hash = createHash('sha256').update(content).digest('hex');
const filename = basename(filePath);
// ...then upload to ctx.config.storage (line 600-609) and INSERT into files table
```

## Location

```
src/core/operations.ts:579-585   (handler: unvalidated read)
src/core/operations.ts:600-609   (optional upload to ctx.config.storage)
src/core/operations.ts:677       (file_upload exported in operations[])
src/mcp/server.ts:36-54          (all operations auto-surfaced as MCP tools)
```

## Impact

- **Arbitrary local file read** reachable via a single MCP call — demonstrated
  with `/etc/passwd` below. No path is off-limits.
- **Exfiltration to configured storage** when `ctx.config.storage` is set
  (S3 / Supabase Storage / LocalStorage). S3 and Supabase endpoints can be
  externally reachable depending on bucket policy.
- **Persistent metadata** in the `files` table (size, sha256, MIME, filename,
  derived storage path) is written even when storage is not configured, and
  is queryable via `file_list`.
- **MCP+LLM threat model:** the `file_upload` caller is the LLM, not the
  user. A prompt-injected Claude Code session reading adversary-controlled
  context (retrieved memory, imported email, scraped URL) will happily
  issue tool calls its user never authorized.

## Reproduction

Verified against `master` HEAD `b7e3005` (v0.10.1) on a local clone.

```bash
# Standalone reproduction of operations.ts:579-585 — no DB needed, this is
# the exact code path executed before the line-594 db.getConnection() call.
$ bun run f7-poc.ts /etc/passwd
{
  filename: "passwd",
  size_bytes: 1657,
  sha256: "f22e891056d1a772ebb7f13e7fc26e959ea2ac7d429d4a75986c6b9598206e10",
  content_preview: "root:x:0:0::/root:/usr/bin/bash\nbin:x:1:1::/:/usr/bin/nologin\n..."
}
```

Invoking the real handler via `gbrain call file_upload '{"path":"/etc/passwd"}'`
in PGLite mode errors at `db.getConnection()` on line 594 — but that happens
_after_ lines 581–582 have already executed, confirming the filesystem read
side-effect. In a Postgres-configured deployment, the full handler completes
and uploads to storage.

## Suggested fix

Add an `upload_sources` allowlist to `GBrainConfig` — users pre-declare which
absolute directories `file_upload` is allowed to read from:

```jsonc
// ~/.gbrain/config.json
{
  "upload_sources": {
    "pictures": "/home/garry/Pictures",
    "downloads": "/home/garry/Downloads"
  }
}
```

At startup each entry is canonicalized with `realpathSync` and stored in an
immutable map. In the handler, resolve the caller-supplied `path` with
`realpathSync` and reject unless it starts with one of the allowed prefixes.
This is structural: the MCP caller cannot reach paths the user hasn't
pre-vetted, regardless of prompt-injection state.

**Relation to PR #95** (security wave 2): `contained()` in `LocalStorage` and
the `file-resolver` containment cover the _destination_ side of file handling
(where files get written inside storage). This issue is on the _source_ side
of `file_upload`, which remains unvalidated.

## Metadata

| | |
|---|---|
| Severity | High |
| Category | Path Traversal / Arbitrary File Read |
| Confidence | High (runtime-verified) |
| Affected version | v0.10.1 (master HEAD `b7e3005`) |
| Reachable via | MCP `file_upload`, CLI `gbrain call file_upload` |

---

Reported as part of an independent security audit of gbrain. Happy to
coordinate timing or clarify any detail — reproduction logs and PoC script
available on request.


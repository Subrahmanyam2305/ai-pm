---
title: >-
  `gbrain migrate --to supabase --url <url>` ignores the --url flag, constructs
  IPv6-only Direct Connection that fails on macOS
type: issue
slug: issue-834
createdAt: '2026-05-10T21:30:31Z'
number: 834
state: open
labels:
  - bug
author: croneill-hackclaw
assignees: []
comments: 0
created_at: '2026-05-10T21:30:31Z'
url: 'https://github.com/garrytan/gbrain/issues/834'
---
# `gbrain migrate --to supabase --url <url>` ignores the --url flag, constructs IPv6-only Direct Connection that fails on macOS

**State**: open | **Labels**: bug
**Author**: croneill-hackclaw | **Comments**: 0

On macOS, `gbrain migrate --to supabase` always attempts to connect to the IPv6 Direct Connection address `2600:1f18:...:5432`, regardless of `--url <session-pooler-url>` flag or SUPABASE_DB_URL/SUPABASE_URL/POSTGRES_URL env vars.

macOS doesn't have IPv6 connectivity by default, so this fails with ECONNREFUSED.

Workaround: stay on PGLite.

Expected: --url flag should override the default URL construction and use the provided Session Pooler URL (port 5432 or 6543 via `*.pooler.supabase.com`).

Repro:
1. Configure gbrain with PGLite engine, ingest data
2. Set DATABASE_URL to Supabase Session Pooler URL
3. Verify psql "$DATABASE_URL" -c "SELECT 1" succeeds
4. Run `gbrain migrate --to supabase --url "$DATABASE_URL"`
5. Observe ECONNREFUSED to IPv6 address despite the override flag

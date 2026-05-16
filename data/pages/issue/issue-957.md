---
title: >-
  deriveDirectUrl produces an IPv6-only hostname, breaking DDL on IPv4-only
  networks (getaddrinfo ENOTFOUND)
type: issue
slug: issue-957
createdAt: '2026-05-13T04:58:26Z'
number: 957
state: open
labels: []
author: brunocechet
assignees: []
comments: 0
created_at: '2026-05-13T04:58:26Z'
url: 'https://github.com/garrytan/gbrain/issues/957'
---
# deriveDirectUrl produces an IPv6-only hostname, breaking DDL on IPv4-only networks (getaddrinfo ENOTFOUND)

**State**: open | **Labels**: none
**Author**: brunocechet | **Comments**: 0

## Summary
`connection-manager.ts::deriveDirectUrl()` maps a Supavisor pooler URL to the direct DB hostname `db.<ref>.supabase.co`. On Supabase Free-tier projects (and possibly some Pro projects), that hostname **only has an IPv6 (AAAA) record — no IPv4 (A) record**. On networks without IPv6 routing (a large fraction of consumer ISPs + many corporate networks), Bun's DNS resolver returns `getaddrinfo ENOTFOUND` with an undefined hostname in the error message, and every DDL operation that goes through the direct pool fails.

This blocks: `gbrain init --migrate-only`, schema migrations (which spawn `gbrain init --migrate-only` via execSync in v0.29.1's orchestrator), `apply-migrations`, and any other code path that calls `connectionManager.ddl()`.

## Environment
- gbrain 0.33.1.0
- macOS 26.5 (Darwin 25.5.0, arm64)
- Bun 1.3.11
- Engine: Postgres on Supabase Free tier (region sa-east-1)
- Network: IPv4-only (typical consumer ISP)

## Repro
```bash
# Configured brain points at the Session Pooler:
$ cat ~/.gbrain/config.json
{"engine":"postgres","database_url":"postgresql://postgres.<ref>:***@aws-1-sa-east-1.pooler.supabase.com:5432/postgres"}

# This fails:
$ gbrain init --migrate-only
getaddrinfo ENOTFOUND

# Drill-down via stack trace shows the failure is in initDirectPool:
#   at sql (.../postgres/src/index.js:112:15)
#   at initDirectPool (src/core/connection-manager.ts:350:13)

# The derived direct URL points at a host with no IPv4:
$ host db.<ref>.supabase.co
db.<ref>.supabase.co has IPv6 address 2600:1f1e:...

$ nslookup db.<ref>.supabase.co
*** Can't find db.<ref>.supabase.co: No answer    # no A record

# Workaround: pin GBRAIN_DIRECT_DATABASE_URL to the pooler URL itself:
$ export GBRAIN_DIRECT_DATABASE_URL="$GBRAIN_DATABASE_URL"
$ gbrain init --migrate-only
# → Schema up to date (engine: postgres). [success]
```

## Impact
- Hard-blocks first-time setup on macOS/Linux IPv4-only networks for users following the documented Supabase auto-provision path.
- Hard-blocks every subsequent upgrade that requires `apply-migrations` (e.g., 0.28.x → 0.33.x).
- Silently hidden because the error message has no hostname — users see `getaddrinfo ENOTFOUND` with no clue what host. Took ~30 minutes of code-walking through `connection-manager.ts` + a manual DNS check to find the IPv6-only host.
- Compounds with the fact that the postinstall hook tries to apply migrations and reports `Migration vX.Y.Z reported status=failed` without surfacing the underlying ENOTFOUND.

## Suggested fixes

In order of preference:

1. **Try IPv4 first, fall back to IPv6 (or vice versa) in `deriveDirectUrl`.** When the direct hostname has no A record, fall back to the pooler URL with a debug-log note. Don't fail closed on a hostname the user didn't even configure.

2. **Surface the actual hostname in the error.** Catch the ENOTFOUND in `initDirectPool` and re-throw with `Error(\`getaddrinfo ENOTFOUND ${this.hostOnly(this._directUrl)} (derived direct host; original pooler URL is reachable)\`)`. The current error message strips the host, which makes the bug nearly invisible.

3. **Make the direct-pool optional.** If `_directUrl` doesn't resolve or doesn't accept connections, fall back to running DDL through the read pool with a startup-log note ("running in single-pool mode — DDL via pooler"). The `// single (no-direct-url)` branch on line 420 already handles this case when `_directUrl` is null — extend it to handle "resolution failed" too.

4. **Document the `GBRAIN_DIRECT_DATABASE_URL` override prominently.** It's mentioned in connection-manager.ts comments but not surfaced in the error message, the setup docs, or the doctor output.

## Detection in doctor
Worth adding to `gbrain doctor`: a `direct_url_dns` check that calls `dns.resolve4(host)` on the derived `_directUrl` and warns when only AAAA records exist. One-line fix surface that prevents the silent hours-long debug.

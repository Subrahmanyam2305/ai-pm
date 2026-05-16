---
title: >-
  gbrain serve --http: admin bootstrap token printed to stderr on every restart,
  no env-var override or suppression flag
type: issue
slug: issue-1024
createdAt: '2026-05-15T13:43:52Z'
number: 1024
state: open
labels: []
author: billy-armstrong
assignees: []
comments: 0
created_at: '2026-05-15T13:43:52Z'
url: 'https://github.com/garrytan/gbrain/issues/1024'
---
# gbrain serve --http: admin bootstrap token printed to stderr on every restart, no env-var override or suppression flag

**State**: open | **Labels**: none
**Author**: billy-armstrong | **Comments**: 0

### Problem

`gbrain serve --http` generates a fresh 32-byte hex admin bootstrap token on every startup ([`src/commands/serve-http.ts:198`](https://github.com/garrytan/gbrain/blob/v0.31.2/src/commands/serve-http.ts#L198)) and prints it in the startup banner to stderr ([`:1014-1016`](https://github.com/garrytan/gbrain/blob/v0.31.2/src/commands/serve-http.ts#L1014)).

Running gbrain under systemd, every restart writes a fresh admin-grade token to journalctl. The token persists in the system journal for as long as the journal retention policy keeps it, well past the 3600s TTL. Anyone with read access to the system journal (sudo, or whoever's in the `systemd-journal` group) can mine restarts for tokens and use them within the live window.

### Repro

```bash
sudo journalctl -u gbrain.service --no-pager | grep -B1 -A2 "Admin Token"
```

Token visible in cleartext across every restart over the journal's retention window.

### Asks (any one)

1. `GBRAIN_ADMIN_BOOTSTRAP_TOKEN` env var so a single operator-managed persistent token is reused across restarts (and not re-printed).
2. `--no-banner-token` flag to suppress the banner block — operators get the token from a separate channel.
3. Print the token only to a state file (e.g. `${XDG_STATE_HOME:-$HOME/.local/state}/gbrain/admin-bootstrap-token`, mode 0600) and emit only `Admin token written to: <path>` to the banner.

Option 1 is the most operator-friendly. Option 3 is the most secure-by-default for new installs.

### Workaround

None — `gbrain serve --http` has no flag or env var that suppresses or overrides the token print today.


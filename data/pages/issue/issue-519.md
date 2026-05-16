---
title: PGLite WASM runtime initialization fails on Linux with Bun 1.3.13
type: issue
slug: issue-519
createdAt: '2026-04-29T17:03:02Z'
number: 519
state: closed
labels: []
author: Hansen1018
assignees: []
comments: 1
created_at: '2026-04-29T17:03:02Z'
closed_at: '2026-04-29T18:50:53Z'
url: 'https://github.com/garrytan/gbrain/issues/519'
---
# PGLite WASM runtime initialization fails on Linux with Bun 1.3.13

**State**: closed | **Labels**: none
**Author**: Hansen1018 | **Comments**: 1

## Bug Description

PGLite-based commands fail immediately with `PGLite failed to initialize its WASM runtime. Aborted().` on Linux with Bun 1.3.13 and gbrain v0.22.8.

This is similar to macOS 26.3 issue #223 but occurs on **Linux (kernel 6.8.0)** with Bun 1.3.13.

## Environment

- OS: Linux (Ubuntu/Debian, kernel 6.8.0-110-generic)
- Bun: 1.3.13
- Node: v24.14.0
- gbrain: 0.22.8 (upgraded from 0.21.0 — same issue on both)
- PGLite: 0.4.3
- Data directory: /root/brain (PGLite mode)

## Steps to Reproduce

1. Run any PGLite-dependent gbrain command:
   ```bash
   DATA_DIR=~/brain gbrain serve
   DATA_DIR=~/brain gbrain list --limit 5
   DATA_DIR=~/brain gbrain query "test"
   ```

All commands fail with the same error before any database operation:
```
PGLite failed to initialize its WASM runtime.
  This is most commonly the macOS 26.3 WASM bug: https://github.com/garrytan/gbrain/issues/223
  Run \`gbrain doctor\` for a full diagnosis.
  Original error: Aborted(). Build with -sASSERTIONS for more info.
```

## Doctor Output

```bash
$ gbrain doctor --fast
GBrain Health Check
===================
  [OK] resolver_health: 30 skills, all reachable
  [OK] skill_conformance: 30/30 skills pass
  [WARN] connection: Skipping DB checks (--fast mode, URL present from config-file-path)

Health score: 95/100. All checks OK (some warnings).
```

Doctor with DB check fails:
```bash
$ gbrain doctor
GBrain Health Check
===================
  [WARN] resolver_health: Could not find skills directory
  [WARN] connection: Could not connect to configured DB (URL from config-file-path); filesystem checks only

Health score: 90/100. All checks OK (some warnings).
```

## Diagnosis

The WASM runtime aborts during `PGlite.create()` with extensions: {vector, pg_trgm} — before any actual database operations. This happens on **every new gbrain process**, regardless of whether a lock file exists.

Previous gbrain serve processes started before this issue appeared continue to work. New processes fail immediately.

## Possible Related Factors

- PGLite 0.4.3 in gbrain dependencies
- Bun 1.3.13 WASM compatibility changes
- Linux kernel 6.8.0

## Workaround

None known. The MCP server cannot start, making all gbrain tools unusable.

## Expected Behavior

PGLite should initialize successfully and accept database operations on Linux with Bun 1.3.13.

---

*Reported via OpenClaw AI assistant*

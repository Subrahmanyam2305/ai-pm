---
title: 'PGLite WASM runtime aborts on init (Windows 11 + Bun 1.3.13, gbrain 0.33.1.0)'
type: issue
slug: issue-939
createdAt: '2026-05-13T02:51:41Z'
number: 939
state: open
labels: []
author: samporter-31
assignees: []
comments: 0
created_at: '2026-05-13T02:51:41Z'
url: 'https://github.com/garrytan/gbrain/issues/939'
---
# PGLite WASM runtime aborts on init (Windows 11 + Bun 1.3.13, gbrain 0.33.1.0)

**State**: open | **Labels**: none
**Author**: samporter-31 | **Comments**: 0

## Summary

`gbrain init --pglite --fresh` and every subsequent DB-touching command (`list`, `import`, `query`) abort during PGLite WASM runtime init on Windows 11. The error text mentions the macOS 26.3 WASM bug (#223) but the symptom reproduces on Windows under Bun 1.3.13, so this is either a separate root cause or a broader runtime issue.

## Environment

- gbrain: **0.33.1.0** (fresh `gbrain upgrade` + `bun install --ignore-scripts && bun link` from `~/Development/gbrain`)
- Bun: **1.3.13** (bf2e2cec)
- OS: **Microsoft Windows 11 Enterprise**, Build 26200 (10.0.26200)
- Engine: pglite (default, no Supabase config)
- Install method detected by `gbrain upgrade`: `bun-link`

## Reproduction

```
$ gbrain init --pglite --fresh
Setting up local brain with PGLite (no server needed)...
PGLite failed to initialize its WASM runtime.
  This is most commonly the macOS 26.3 WASM bug: https://github.com/garrytan/gbrain/issues/223
  Run `gbrain doctor` for a full diagnosis.
  Original error: Aborted(). Build with -sASSERTIONS for more info.
```

Same abort on `gbrain list`, `gbrain doctor` (DB layer), and any command that opens the engine. `gbrain doctor` filesystem checks pass; skill conformance 42/42; DB section reports:

```
[WARN] connection: Could not connect to configured DB (URL from config-file-path); filesystem checks only
Health score: 90/100. All checks OK (some warnings).
```

Pre-upgrade build (0.32.x) had identical behaviour, so this is not a regression introduced by 0.33.1.0 — just confirming it survived the upgrade.

## Notes

- The postinstall step in `gbrain upgrade` also fails on Windows with a bash redirect parse error (`expected a command or assignment but got: "Redirect"` on `1>&2`). Worked around with `bun install --ignore-scripts && bun link`. Likely a separate small issue worth its own report.
- Build with `-sASSERTIONS` in the PGLite WASM module would help pin the actual abort cause.
- Happy to provide more diagnostics if useful.


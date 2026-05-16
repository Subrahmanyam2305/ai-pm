---
title: >-
  `gbrain doctor --json` writes progress lines to stderr; `--json` should be
  silent
type: issue
slug: issue-693
createdAt: '2026-05-06T23:09:38Z'
number: 693
state: open
labels: []
author: simonkhc
assignees: []
comments: 0
created_at: '2026-05-06T23:09:38Z'
url: 'https://github.com/garrytan/gbrain/issues/693'
---
# `gbrain doctor --json` writes progress lines to stderr; `--json` should be silent

**State**: open | **Labels**: none
**Author**: simonkhc | **Comments**: 0

## Environment

- gbrain `0.18.2`
- Linux (PGLite backend)

## Reproducer

```
$ gbrain --version
gbrain 0.18.2

$ gbrain doctor --json 1>/tmp/doctor.stdout 2>/tmp/doctor.stderr

$ head -3 /tmp/doctor.stdout
{"schema_version":2,"status":"warnings","health_score":70,"checks":[{"name":"resolver_health","status":"warn", ... }]}

$ head -5 /tmp/doctor.stderr
[doctor.db_checks] start
[doctor.db_checks] connection
[doctor.db_checks] pgvector
[doctor.db_checks] pgbouncer_prepare
[doctor.db_checks] rls
```

```
$ gbrain doctor --json 2>&1 | jq -r '.status'
parse error: Invalid numeric literal at line 1, column 7
```

## Expected

`--json` is a machine-readable mode. With `--json` set, stdout has the JSON object (works today), and stderr is silent — or at minimum, structured (e.g., NDJSON progress events) rather than `[doctor.db_checks] connection` style human prose.

The common shell idiom `cmd --json 2>&1 | jq` should not break.

## Actual

`gbrain doctor --json` emits 13 `[doctor.db_checks] ...` progress lines to stderr alongside the JSON object on stdout. Scripts that redirect stderr to `/dev/null` work fine; scripts that combine streams (or end users running the command interactively) see the noise. The `--fast --json` variant is silent — only the full DB-check path is noisy.

```
$ gbrain doctor --fast --json 2>/tmp/fast.stderr
$ wc -l /tmp/fast.stderr
0 /tmp/fast.stderr
```

## Suggested fix

Either:
1. Gate the `[doctor.db_checks] *` writes on `!opts.json` (simplest), or
2. Convert them to NDJSON progress events on stderr when `--json` is set so structured consumers can stream them.

Option 1 matches the silent behavior of `--fast --json` and is what most CLIs do (`--json` implies quiet).

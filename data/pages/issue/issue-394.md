---
title: >-
  gbrain dream --dry-run --json prints [dry-run] preamble on stdout before JSON
  CycleReport
type: issue
slug: issue-394
createdAt: '2026-04-24T09:04:59Z'
number: 394
state: open
labels: []
author: ChenyqThu
assignees: []
comments: 0
created_at: '2026-04-24T09:04:59Z'
url: 'https://github.com/garrytan/gbrain/issues/394'
---
# gbrain dream --dry-run --json prints [dry-run] preamble on stdout before JSON CycleReport

**State**: open | **Labels**: none
**Author**: ChenyqThu | **Comments**: 0

### Observed

Running `gbrain dream --dry-run --json [--dir DIR]` prints a human-readable preamble to stdout before the JSON:

```
$ gbrain dream --dry-run --json --dir ~/brain | head -3
[dry-run] Would embed 0 chunks across 1953 pages
{
  "schema_version": "1",
```

The JSON starts at byte 49 (offset varies with page/chunk counts). Anything downstream that pipes stdout into `jq`, a JSON parser, or `JSON.parse()` gets a parse error on the first non-whitespace char.

Reproduces on release 0.18.2. Likely originates in `src/core/cycle.ts` embed phase (or `src/commands/embed.ts`) — a `console.log` guarded by `opts.dryRun` that didn't get the `--json` suppression treatment.

### Expected

With `--json`, stdout should be a single JSON document (or JSONL stream). All progress / human-readable output should go to stderr. This matches the documented contract in `docs/progress-events.md`:

> Progress always writes to **stderr**. Stdout stays clean for data output (`--json` payloads, final summaries, JSON action events from `extract`).

### Minimal reproducer

```bash
# Any brain with chunks that would otherwise embed.
gbrain dream --dry-run --json --dir ~/brain | python3 -c 'import sys, json; json.load(sys.stdin)'
# → json.decoder.JSONDecodeError: Expecting value: line 1 column 1 (char 0)
```

Compare `--dry-run` without `--json` — the preamble is fine there, that's a legitimate user-facing message.

### Suggested fix

In the embed phase (`src/core/cycle.ts:runPhaseEmbed` or wherever the `[dry-run] Would embed ...` line is emitted), gate the `console.log` on `!opts.json`, matching how the rest of the cycle phases handle it. Alternatively route the message to stderr via `process.stderr.write(...)`.

Search pattern to find the site:

```bash
rg --type ts 'Would embed' src/
```

### Context

Low severity — downstream consumers can defensively slice from the first `{` to the last `}` before parsing. Filed so future agents that pipe `gbrain dream --json` don't hit the same defensiveness requirement.


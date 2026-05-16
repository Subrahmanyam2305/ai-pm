---
title: >-
  `gbrain put --file <path>` silently ignored; flag is `--content`, unknown
  flags should error
type: issue
slug: issue-380
createdAt: '2026-04-24T03:12:23Z'
number: 380
state: open
labels: []
author: justfoldapp
assignees: []
comments: 0
created_at: '2026-04-24T03:12:23Z'
url: 'https://github.com/garrytan/gbrain/issues/380'
---
# `gbrain put --file <path>` silently ignored; flag is `--content`, unknown flags should error

**State**: open | **Labels**: none
**Author**: justfoldapp | **Comments**: 0

## Summary

`gbrain put <slug> --file <path>` is silently ignored — `--file` isn't a registered flag. The only documented flag is `--content`. When `--file` is passed, gbrain swallows it and falls back to reading stdin. Depending on whether stdin is connected, the call either:

- **fails opaquely** with `ENXIO: no such device or address, open '/dev/stdin'`, or
- **succeeds but writes garbage** — creates a page with only auto-derived `title`/`type` (no body, no tags, no chunks).

This bites anyone following a natural "write this file to that slug" mental model (including the `gbrain put <slug> [< file.md]` hint in `gbrain --help`, which looks like a `--file` flag at first glance).

## Repro

```bash
cat > /tmp/repro.md <<'EOF'
---
title: Repro Page
type: concept
tags: [bug-repro, gbrain, cli]
---

# Repro Page

Deliberately minimal body.
EOF

# Case 1 — --file, stdin closed: opaque ENXIO
gbrain put concepts/repro-a --file /tmp/repro.md < /dev/null
# ENXIO: no such device or address, open '/dev/stdin'

# Case 2 — --file + stdin content: --file is ignored, stdin wins
cat /tmp/repro.md | gbrain put concepts/repro-b --file /nonexistent/path
# -> succeeds, creates concepts/repro-b with the full content from the PIPED file,
#    proving --file path is ignored.

# Case 3 — --file pointing at real file, no stdin pipe: page created but empty
gbrain put concepts/repro-c --file /tmp/repro.md
# -> chunks: 0, body empty, only title/type from slug-derivation.

# Case 4 — the only working pattern (per --help):
gbrain put concepts/repro-d --content "$(cat /tmp/repro.md)"
# OR
cat /tmp/repro.md | gbrain put concepts/repro-e
```

## Expected behavior

At least one of:

1. `--file <path>` is a real, documented flag that reads the file and passes it through the same chunk/embed/auto-link pipeline as `--content`.
2. Unknown flags cause the CLI to exit with "unknown flag" rather than silently ignore.
3. The `gbrain --help` top-line hint `put <slug> [< file.md]` is clarified in the per-command help too, so newcomers don't invent `--file` from intuition.

Option 1 is the friendliest — `--file` is what most users want first. Option 2 prevents the silent-garbage case even without adding `--file`.

## Environment

- gbrain: v0.18.2
- Engine: postgres (Supabase), schema v24 (all migrations applied)
- Runtime: Bun 1.3.13 on Ubuntu 24.04 (WSL2)
- Shell: bash

## Observed side effect

During an install + upgrade workflow this evening we lost ~30 minutes of debugging time because an agent had been told in its prompt to "write pages via `gbrain put --file <path>`". Every call created an empty page with just title/type and the agent believed it had succeeded. Classic confabulation assist.

## Suggested fix (small)

Either add a `--file <path>` alias that calls the same internal put as `--content`, or change the CLI parser to reject unknown options. The latter is ~5 lines and prevents the opaque-failure class.


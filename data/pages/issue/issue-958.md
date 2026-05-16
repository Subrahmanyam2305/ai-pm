---
title: >-
  gbrain sync's 'sources add <id>' hint suggests IDs that exceed the 32-char
  limit
type: issue
slug: issue-958
createdAt: '2026-05-13T05:08:28Z'
number: 958
state: open
labels: []
author: brunocechet
assignees: []
comments: 0
created_at: '2026-05-13T05:08:28Z'
url: 'https://github.com/garrytan/gbrain/issues/958'
---
# gbrain sync's 'sources add <id>' hint suggests IDs that exceed the 32-char limit

**State**: open | **Labels**: none
**Author**: brunocechet | **Comments**: 0

## Summary
When running \`gbrain sync\` in a repo with a long basename, the helpful error message suggests an ID that is then rejected by \`gbrain sources add\` for being too long.

## Environment
- gbrain 0.33.1.0
- macOS 26.5

## Repro
```bash
$ cd /Users/me/some-repo-with-a-longer-name
$ gbrain sync --no-pull
Source "gstack-code-some-repo-with-a-longer-name-77a69214-c23834" not found.
Available sources: run `gbrain sources list` to see registered sources,
or `gbrain sources add gstack-code-some-repo-with-a-longer-name-77a69214-c23834` to create it.

$ gbrain sources add gstack-code-some-repo-with-a-longer-name-77a69214-c23834 --path . --federated
Invalid source id "gstack-code-some-repo-with-a-longer-name-77a69214-c23834".
Must be 1-32 lowercase alnum chars with optional interior hyphens.
```

The suggested 43-char ID violates the 32-char limit. Same for any repo name long enough.

## Impact
- Users follow the verbatim hint, get rejected, have to guess the right truncation. The error doesn't say "try this 32-char version".
- For some shorter repos, the same auto-derivation truncates AGGRESSIVELY and uses a 4-char hash prefix like `vice` (e.g. `gstack-code-vice-64c1a6f8-5d464a` for a repo named `core-service`). This loses the repo name entirely — searching `gbrain sources list` for "core-service" returns nothing.

## Suggested fix
Either:
1. Auto-derive an ID that fits 32 chars deterministically (e.g., `gstack-code-<truncated-name>-<6-char-hash>`, capped at 32). Use this same ID in both the "not found" error and the auto-creation path.
2. Or accept the long ID. The 32-char limit looks arbitrary — bump it to 64.

Either way, the two surfaces (sync's hint + sources add's validator) should agree on what's a valid source ID.

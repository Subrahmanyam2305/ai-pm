---
title: >-
  skillpack-check exits 2 under no-brain temp HOME because doctor --fast --json
  fails
type: issue
slug: issue-1082
createdAt: '2026-05-16T16:34:09Z'
number: 1082
state: open
labels: []
author: CaiusPrime
assignees: []
comments: 0
created_at: '2026-05-16T16:34:09Z'
url: 'https://github.com/garrytan/gbrain/issues/1082'
---
# skillpack-check exits 2 under no-brain temp HOME because doctor --fast --json fails

**State**: open | **Labels**: none
**Author**: CaiusPrime | **Comments**: 0

## Summary

After rebasing local branch `upgrade/v030-patched` onto `origin/master` v0.35.1.0, the targeted test `test/skillpack-check.test.ts` fails deterministically because `gbrain skillpack-check` returns exit code 2 in a no-brain temp HOME fixture.

## Reproduction

From the repo root:

```bash
TMP=$(mktemp -d /tmp/gbrain-skillpack-raw-XXXXXX)
HOME="$TMP" GBRAIN_HOME="$TMP/.gbrain" bun run src/cli.ts skillpack-check
```

Observed: exit code 2. Stdout report includes:

```json
{
  "healthy": false,
  "summary": "gbrain skillpack needs attention: 1 action(s) — Investigate doctor failure: doctor failed: Command failed: bun run /Users/caius/gbrain/src/cli.ts doctor --fast --json",
  "actions": [
    "Investigate doctor failure: doctor failed: Command failed: bun run /Users/caius/gbrain/src/cli.ts doctor --fast --json"
  ],
  "doctor": {
    "error": "doctor failed: Command failed: bun run /Users/caius/gbrain/src/cli.ts doctor --fast --json"
  },
  "migrations": {
    "stdout": "No brain configured. Run `gbrain init` to set one up.\n"
  }
}
```

The test fixture strips `DATABASE_URL` / `GBRAIN_DATABASE_URL` and expects `skillpack-check` to remain filesystem-only for the healthy/partial install paths. Current behavior shells to `doctor --fast --json`; doctor fails when no brain is configured, so `skillpack-check` reports indeterminate exit 2.

## Impact

`bun test test/skillpack-check.test.ts` currently reports:

```text
1 pass, 4 fail
Expected exit 0/1, received 2
```

## Open question

Should no-brain/no-DB under `skillpack-check` be treated as:

1. action-needed exit 1 with a clear `gbrain init` action, preserving agent-readable health semantics; or
2. indeterminate exit 2, in which case tests should be updated?

The current docs/help say exit 2 means binary or subcommand crash / could not determine. In this case the subcommand failure is deterministic because no brain is configured.


---
title: >-
  Every gbrain CLI invocation prints 3 [ai.gateway] warnings to stderr — promote
  to debug level
type: issue
slug: issue-956
createdAt: '2026-05-13T04:08:01Z'
number: 956
state: closed
labels: []
author: brunocechet
assignees: []
comments: 1
created_at: '2026-05-13T04:08:01Z'
closed_at: '2026-05-13T04:59:06Z'
url: 'https://github.com/garrytan/gbrain/issues/956'
---
# Every gbrain CLI invocation prints 3 [ai.gateway] warnings to stderr — promote to debug level

**State**: closed | **Labels**: none
**Author**: brunocechet | **Comments**: 1

## Summary
Every single `gbrain` CLI command (including `gbrain --version`, `gbrain doctor`, `gbrain search`, `gbrain --help`) prints these 3 lines to stderr:

```
[ai.gateway] recipe "google" declares an embedding touchpoint without max_batch_tokens; recursion is the only safety net for batch caps.
[ai.gateway] recipe "ollama" declares an embedding touchpoint without max_batch_tokens; recursion is the only safety net for batch caps.
[ai.gateway] recipe "litellm" declares an embedding touchpoint without max_batch_tokens; recursion is the only safety net for batch caps.
```

## Environment
- gbrain 0.28.12
- macOS 26.5

## Impact
- Breaks log scanning: scripts that diff stderr or grep for "real" errors have to filter these out every time.
- Breaks JSON-piped CLI output: `gbrain call list_pages '{}' | jq` fails because the stderr/stdout merging in some shells injects warnings into the JSON stream (yes, even with `2>/dev/null` they sometimes leak — see repro below).
- Pollutes the dev experience: in a 5-minute eval session, these accounted for ~30% of all visible terminal output.

## Repro
```bash
$ gbrain --version 2>&1 | head -10
[ai.gateway] recipe "google" declares an embedding touchpoint without max_batch_tokens; recursion is the only safety net for batch caps.
[ai.gateway] recipe "ollama" declares an embedding touchpoint without max_batch_tokens; recursion is the only safety net for batch caps.
[ai.gateway] recipe "litellm" declares an embedding touchpoint without max_batch_tokens; recursion is the only safety net for batch caps.
gbrain 0.28.12

# Even `--version` triggers them — they fire at CLI init, before the subcommand runs.
```

## Suggested fix
Two clean options:
1. **Fix the upstream recipe configs.** Add `max_batch_tokens` to the google/ollama/litellm AI gateway recipes (it sounds like a config-only fix — they already have batch caps via recursion as the safety net).
2. **Promote to debug level.** If `max_batch_tokens` is genuinely worth warning about, gate behind `GBRAIN_LOG=debug` or `gbrain --verbose`. Don't print warnings the user can't act on.

Either fix is a one-character change to a few config files. The current state is paper-cut spam on every CLI invocation.

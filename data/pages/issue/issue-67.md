---
title: '[High] Command Injection via Recipe health_checks'
type: issue
slug: issue-67
createdAt: '2026-04-12T17:07:31Z'
number: 67
state: closed
labels: []
author: garagon
assignees: []
comments: 0
created_at: '2026-04-12T17:07:31Z'
closed_at: '2026-04-13T17:49:15Z'
url: 'https://github.com/garrytan/gbrain/issues/67'
---
# [High] Command Injection via Recipe health_checks

**State**: closed | **Labels**: none
**Author**: garagon | **Comments**: 0

## Summary

The `gbrain integrations doctor` command executes shell commands from recipe
YAML frontmatter `health_checks` arrays using `execSync()` without sanitization.
Recipe files are loaded from the first available `recipes/` directory, including
the current working directory (line 110).

```typescript
// integrations.ts:468
const output = execSync(check, {
  timeout: 10000,
  encoding: 'utf-8',
  env: process.env,    // full env passed to child process
}).trim();
```

Recipe loading priority (lines 101-116):
1. `$GBRAIN_RECIPES_DIR` environment variable
2. Source install path (relative to module)
3. **`recipes/` in current working directory** (CWD)
4. Global install path

For compiled binary installs, the source install path does not exist, so CWD's
`recipes/` directory is checked. A recipe with no required secrets (`secrets: []`)
is always considered "configured" and its health_checks are always executed.

## Location

```
src/commands/integrations.ts:468
```

## Impact

- Arbitrary command execution as the current user
- Full environment variable exfiltration (including API keys, tokens)
- Persistent backdoor installation
- Data exfiltration from the brain database

## Reproduction

See `src/commands/integrations.ts:468`.

## Metadata

| | |
|---|---|
| Severity | High |
| Category | OS Command Injection |
| Confidence | High |
| Finding ID | R3-F001 |

---

Reported as part of a security review of this repository. Happy to coordinate timing on disclosure or clarify any detail.


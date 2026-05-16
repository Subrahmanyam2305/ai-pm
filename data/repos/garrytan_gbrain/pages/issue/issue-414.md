---
title: 'smoke-test/SKILL.md missing required `version:` frontmatter key'
type: issue
slug: issue-414
createdAt: '2026-04-25T12:27:20Z'
number: 414
state: closed
labels: []
author: 0xjackyang
assignees: []
comments: 1
created_at: '2026-04-25T12:27:20Z'
closed_at: '2026-05-10T03:34:40Z'
url: 'https://github.com/garrytan/gbrain/issues/414'
---
# smoke-test/SKILL.md missing required `version:` frontmatter key

**State**: closed | **Labels**: none
**Author**: 0xjackyang | **Comments**: 1

**File:** `skills/smoke-test/SKILL.md` (origin/master @ 11abb24)

**Issue:** Frontmatter is missing the `version:` key that every other skill on master ships with. The skill's own [`skillify` contract](https://github.com/garrytan/gbrain/blob/master/skills/skillify/SKILL.md) (line 76) explicitly requires it:

> "Frontmatter must include `name`, `version`, `description`, `triggers[]`, `tools[]`, `mutating`."

`smoke-test`'s frontmatter:

```yaml
---
name: smoke-test
description: |
  Post-restart smoke tests + auto-fix for gbrain and OpenClaw environments.
  ...
triggers:
  - "smoke test"
  ...
tools:
  - exec
  - read
mutating: true
---
```

Compare against e.g. `minion-orchestrator/SKILL.md`, `skillify/SKILL.md`, `skillpack-check/SKILL.md` — all carry `version: 1.0.0`.

**Discovered:** while syncing upstream master into a Hermes profile (commit 11abb24). 28 of 29 skills have `version`; only `smoke-test` does not.

**Suggested fix:** add `version: 1.0.0` to `smoke-test/SKILL.md` frontmatter (one-line patch, matching siblings).

---
title: >-
  frontmatter audit: false-positive MISSING_OPEN on convention plain-markdown
  files (CHANGELOG, README, CONTRIBUTING, LICENSE, test fixtures)
type: issue
slug: issue-1074
createdAt: '2026-05-16T14:17:53Z'
number: 1074
state: open
labels: []
author: bautrey
assignees: []
comments: 0
created_at: '2026-05-16T14:17:53Z'
url: 'https://github.com/garrytan/gbrain/issues/1074'
---
# frontmatter audit: false-positive MISSING_OPEN on convention plain-markdown files (CHANGELOG, README, CONTRIBUTING, LICENSE, test fixtures)

**State**: open | **Labels**: none
**Author**: bautrey | **Comments**: 0

## Summary

`gbrain doctor` flags `frontmatter_integrity` as `warn` for plain-markdown files that conventionally never carry YAML frontmatter — CHANGELOG, README, CONTRIBUTING, LICENSE, ETHOS, test fixtures, etc. — including files inside gbrain's own repo when it's ingested as a source. The audit is correct that the files lack frontmatter; flagging them as integrity issues is the part that feels off.

## Repro

Doctor output from a healthy-looking install with two sources (gbrain + gstack clones):

> `frontmatter_integrity`: **warn** — 161 frontmatter issue(s) across 2 source(s). gbrain: 93 (MISSING_OPEN=91, NESTED_QUOTES=2); gstack: 68 (MISSING_OPEN=68). Fix: `gbrain frontmatter validate <source-path> --fix`

Representative files in gbrain's own repo getting MISSING_OPEN:

- `CHANGELOG.md`
- `CONTRIBUTING.md`
- `ETHOS.md`
- `INSTALL_FOR_AGENTS.md`
- `SECURITY.md`
- `README*.md`
- `test/fixtures/**/BRIEF.md`
- `qa/references/issue-taxonomy.md`
- `review/checklist.md`

These are intentionally frontmatter-less — they're project conventions, not knowledge pages.

## Why `gbrain frontmatter generate --fix` isn't the right answer here

For our own content, `--fix` is great. For files tracked in upstream repos we clone (gbrain itself, gstack, others), writing frontmatter into them creates a git-dirty state in a checkout we don't own. We can't realistically run `--fix` on upstream clones, and we don't want to maintain a fork just to add YAML headers to a CHANGELOG.

## Proposed fixes (pick one or combine)

1. **`exclude-globs` config** — let operators add patterns the frontmatter check skips. Something like:
   ```json
   {
     "frontmatter": {
       "exclude_globs": [
         "**/CHANGELOG.md",
         "**/CONTRIBUTING.md",
         "**/README*.md",
         "**/LICENSE*",
         "test/fixtures/**",
         "qa/templates/**"
       ]
     }
   }
   ```

2. **Built-in allowlist for well-known plain-markdown filenames** — CHANGELOG, README, CONTRIBUTING, LICENSE, CODE_OF_CONDUCT, SECURITY, ETHOS, INSTALL*, plus a path filter for `test/fixtures/` and `qa/templates/`. Could be on by default with an opt-out flag for strict shops.

3. **Severity tier:** keep the file in the audit but downgrade convention-plain-markdown matches from `warn` to `info`. The doctor would still surface them with `--verbose` but wouldn't drag `frontmatter_integrity` into warn just because a repo has a CHANGELOG.

Option 1 is the most explicit; option 2 is the most ergonomic; option 3 is the smallest change.

## Context

This isn't blocking — `frontmatter_integrity` at warn just keeps the overall health_score from hitting 100. Filing because the noise is hiding any real frontmatter problems we might one day have in our own content. Happy to PR if there's a preferred direction.

Thanks for gbrain — using it daily.

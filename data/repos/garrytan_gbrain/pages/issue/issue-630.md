---
title: >-
  doctor resolver health should discover installed skills and use SKILL.md
  triggers
type: issue
slug: issue-630
createdAt: '2026-05-05T01:48:04Z'
number: 630
state: open
labels: []
author: shandutta
assignees: []
comments: 0
created_at: '2026-05-05T01:48:04Z'
url: 'https://github.com/garrytan/gbrain/issues/630'
---
# doctor resolver health should discover installed skills and use SKILL.md triggers

**State**: open | **Labels**: none
**Author**: shandutta | **Comments**: 0

## Summary

`gbrain doctor` resolver health currently depends too heavily on the process cwd and `RESOLVER.md` table rows. In an installed CLI setup, running doctor outside the source checkout can fail to find the installed `skills/` directory. Separately, routing evals can report false misses when the natural routing signal lives in `SKILL.md` frontmatter `triggers:` rather than a literal `RESOLVER.md` row.

## Why this matters

Doctor should validate whether GBrain can find and route its own skills. If the installed CLI cannot discover its own skillpack from normal operator cwd, the health check is brittle. If resolver health ignores skill frontmatter triggers, it can flag healthy skills as unreachable/missed even though the skillpack itself contains the intended trigger model.

## Proposed fix

Two small changes have tested well locally:

1. Add an installed-root fallback for doctor resolver discovery:
   - keep cwd walk behavior;
   - if cwd discovery fails, walk upward from the installed module/CLI location and find `skills/RESOLVER.md` or equivalent resolver files.

2. For resolver-health routing evals, build the trigger index from both:
   - `RESOLVER.md` table rows;
   - each skill's `SKILL.md` frontmatter `triggers:`.

Then keep legitimate co-routing explicit in `routing-eval.jsonl` via `ambiguous_with`, rather than weakening the checker.

## Local validation

A local patch stack against recent `origin/master` passes:

```bash
bun test test/check-resolvable.test.ts test/repo-root.test.ts test/routing-eval.test.ts
# 74 pass, 0 fail
```

Local doctor result after the patch:

```text
resolver_health: ok — 39 skills, all reachable
skill_conformance: ok — 39/39 skills pass
```

## Local commits available as reference

- `0275e35` — Fix doctor resolver discovery outside repo cwd
- `3671f28` — Make doctor resolver health use installed skill triggers

Happy to turn this into a PR from a fork if useful.


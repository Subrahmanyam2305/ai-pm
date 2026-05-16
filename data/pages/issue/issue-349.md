---
title: 'check-resolvable Check 6: brain filing validation'
type: issue
slug: issue-349
createdAt: '2026-04-23T01:29:35Z'
number: 349
state: closed
labels: []
author: ekalpas
assignees: []
comments: 1
created_at: '2026-04-23T01:29:35Z'
closed_at: '2026-04-23T01:32:26Z'
url: 'https://github.com/garrytan/gbrain/issues/349'
---
# check-resolvable Check 6: brain filing validation

**State**: closed | **Labels**: none
**Author**: ekalpas | **Comments**: 1

Deferred from PR #325 (v0.16.4). The `gbrain check-resolvable` CLI shipped with 4 of the 6 originally-planned checks; this is one of the two deferred during plan-ceo-review.

## What

Add detection logic so `gbrain check-resolvable` verifies that skills which mutate the brain (write pages, create files under `brain/people/`, `brain/companies/`, etc.) have corresponding filing entries in `skills/_brain-filing-rules.md`.

## Why

A skill can silently file pages under a path the filing rules don't cover, leading to drift between "where do things live" (rules) and "where things actually land" (skills writing pages). This check closes the loop: if a skill writes to `brain/X/`, `_brain-filing-rules.md` must have a rule for `X/`.

## How

1. Scan `skills/*/SKILL.md` bodies for brain path references (regex patterns like `brain/people/`, `brain/companies/`, `wiki/people/`, etc.).
2. Parse `skills/_brain-filing-rules.md` into a set of covered top-level directories + path conventions.
3. For each mutating skill, flag any brain-path usage not covered by a filing rule.
4. Add a new issue type (e.g. `missing_filing_rule`) to `CheckResolvableReport`.
5. Update `DEFERRED[]` in `src/commands/check-resolvable.ts` to drop Check 6 once landed.

## Acceptance

- New check runs under `gbrain check-resolvable` (default + `--json`).
- Fails loud on the first known mismatch in the current tree (or reports clean if none exist today).
- Unit test in `test/check-resolvable.test.ts` covers at least: skill writes to `brain/X/`, no rule for `X/` → flagged; skill writes to `brain/X/`, rule for `X/` present → clean.

## Effort

~2-4 hrs including tests. The path-scan + rule-parse is the bulk of it.

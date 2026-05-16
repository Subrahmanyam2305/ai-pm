---
title: 'feat: backlinks check/fix, page lint, and report commands'
type: commit
slug: commit-13fca37
createdAt: '2026-04-12T07:25:44Z'
sha: 13fca3768b08cd9c93dcb6d95510795dc7e57e46
short_sha: 13fca37
author: garrytan
date: '2026-04-12T07:25:44Z'
message: |-
  feat: backlinks check/fix, page lint, and report commands

  Three new deterministic tools (zero LLM calls):

  - gbrain backlinks check/fix -- scans brain for entity mentions without
    back-links, creates them. Enforces the Iron Law from the skills.
  - gbrain lint [--fix] -- catches LLM preambles, code fence wrapping,
    placeholder dates, missing frontmatter, broken citations, empty sections.
    --fix auto-strips fixable artifacts.
  - gbrain report --type <name> -- saves timestamped reports to
    brain/reports/{type}/YYYY-MM-DD-HHMM.md for audit trails.

  33 new tests (409 total, 0 fail).
url: >-
  https://github.com/garrytan/gbrain/commit/13fca3768b08cd9c93dcb6d95510795dc7e57e46
---
# feat: backlinks check/fix, page lint, and report commands

**Author**: Garry Tan
**Date**: 2026-04-12T07:25:44Z
**SHA**: 13fca3768b08cd9c93dcb6d95510795dc7e57e46


Three new deterministic tools (zero LLM calls):

- gbrain backlinks check/fix -- scans brain for entity mentions without
  back-links, creates them. Enforces the Iron Law from the skills.
- gbrain lint [--fix] -- catches LLM preambles, code fence wrapping,
  placeholder dates, missing frontmatter, broken citations, empty sections.
  --fix auto-strips fixable artifacts.
- gbrain report --type <name> -- saves timestamped reports to
  brain/reports/{type}/YYYY-MM-DD-HHMM.md for audit trails.

33 new tests (409 total, 0 fail).

---
title: >-
  gbrain init --migrate-only emits excessive PostgreSQL NOTICE logs on
  existing   schema
type: issue
slug: issue-1059
createdAt: '2026-05-16T05:12:42Z'
number: 1059
state: open
labels: []
author: codxt
assignees: []
comments: 0
created_at: '2026-05-16T05:12:42Z'
url: 'https://github.com/garrytan/gbrain/issues/1059'
---
# gbrain init --migrate-only emits excessive PostgreSQL NOTICE logs on existing   schema

**State**: open | **Labels**: none
**Author**: codxt | **Comments**: 0

  - Command: `gbrain init --migrate-only`
  - Symptom: Railway rate limit 500 logs/sec, messages dropped
  - Repeated output: `relation "... " already exists, skipping`, SQLSTATE `42P07`
  - Expected: successful idempotent migrations should be quiet or summarize
    notices
  - Suggested fix: suppress PostgreSQL `NOTICE` output during migrations, e.g. set
    `client_min_messages=warning`, avoid creating already-existing objects
    noisily, or aggregate duplicate notices into a summary

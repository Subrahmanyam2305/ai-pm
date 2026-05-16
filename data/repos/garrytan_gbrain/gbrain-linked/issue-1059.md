---
title: >-
  gbrain init --migrate-only emits excessive PostgreSQL NOTICE logs on
  existing   schema
type: issue
tags:
  - issue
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

---
title: 'docs: expand brain schema with database architecture and OSS smoothing'
type: pr
slug: pr-4
createdAt: '2026-04-07T07:02:54Z'
number: 4
state: closed
merged: true
author: garrytan
reviewers: []
created_at: '2026-04-07T07:02:54Z'
merged_at: '2026-04-07T07:24:16Z'
url: 'https://github.com/garrytan/gbrain/pull/4'
base: master
head: garrytan/schema-doc-v2-only
---
# PR #4: docs: expand brain schema with database architecture and OSS smoothing

**State**: closed (merged)
**Author**: garrytan
**Changes**: +undefined/-undefined across undefined files
**Branch**: garrytan/schema-doc-v2-only → master

## Summary

Rewrites `docs/GBRAIN_RECOMMENDED_SCHEMA.md` with expanded architecture and smoothed language for open source:

- **Database architecture**: presents entity registry, event ledger, fact store, and relationship graph as the core architecture (previously framed as a future upgrade)
- **Entity identity and deduplication**: canonical slugs, aliases, dedup protocol, merge protocol
- **Enrichment sources**: ordered by value (your interactions > meetings > email > social > APIs), data source skill recommendations, browser budget
- **Epistemic discipline**: source-typing rules (observed/self-described/inferred), confidence tracking, correction protocol
- **Worked examples**: three end-to-end scenarios (meeting ingestion chain, email triage with resolver, compound effect showing autonomous tier escalation)
- **Operational**: cron job design with "how crons feed the brain" flywheel, write hotspot mitigations, concurrency guidance
- **OSS readiness**: smoothed language throughout for open-source publication

## Pre-Landing Review
No issues found. Docs-only change.

## Test plan
- [x] All tests pass (94 pass, 2 pre-existing failures unrelated to this change)
- [x] No V1/V2/v1/v2 references in output
- [x] No sensitive language (dossier, therapist, fears, weakness, iMessage, WhatsApp)
- [x] All plan items addressed (21/21 DONE)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

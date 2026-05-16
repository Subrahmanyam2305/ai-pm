---
title: >-
  Proposal: server-side tier-aware boost + split content_hash fast-path for
  mapper-only writes
type: issue
slug: issue-638
createdAt: '2026-05-05T09:32:42Z'
number: 638
state: open
labels: []
author: chengzehsu
assignees: []
comments: 1
created_at: '2026-05-05T09:32:42Z'
url: 'https://github.com/garrytan/gbrain/issues/638'
---
# Proposal: server-side tier-aware boost + split content_hash fast-path for mapper-only writes

**State**: open | **Labels**: none
**Author**: chengzehsu | **Comments**: 1

Hi! I run a fork (`chengzehsu/gbrain`) deployed on Zeabur that ships frontmatter through a notion-sync mapper. Two improvements I built and tested locally that solve real production pain — would love your guidance on how to integrate (or whether to integrate at all).

## Problem 1 — retrieval ranking is purely cosine + compiled_truth boost; no tier signal at server level

When a brain has Sales-FAQ-style tier=1 pages alongside high-volume tier=3 task pages with similar lexical surface, hybridSearch's RRF + cosine score buries the tier=1 FAQ. We had a Slack QA bot return task-pipeline pages 37 times in a row for "方案導入時，基線怎麼計算？" while the actual tier=1 FAQ ranked 5th.

**Proposed fix** ([chengzehsu/gbrain#1, MERGED locally](https://github.com/chengzehsu/gbrain/pull/1)): add `BrainEngine.getTiersForSlugs(slugs)` reading `pages.frontmatter->>'tier'` (regex-guarded int cast) + `applyTierBoost` in `hybrid.ts` (tier=1: 1.5x, tier=2: 1.15x, tier=3/0: identity), called via `Promise.allSettled` alongside `applyBacklinkBoost`. Env-gated default ON (`GBRAIN_TIER_BOOST=false` to disable). 8 tests including a regression guard.

Codex review thread: 019df37c-a25f-7f91-b5de-a160cc5bfc0d. Round 1 ⛔ found 3 P1 + 1 P2 (SQL cast on bad frontmatter, missing keyword-only path coverage, Promise.all coupling) — all addressed in round 2 ✅.

## Problem 2 — content_hash invalidates on every mapper schema change → mass re-embed

`importFromContent` hashes `{title, type, compiled_truth, timeline, frontmatter, tags}`. When notion-sync mapper adds frontmatter fields (we recently added `trust_tier`, `confirmed_by`, `draft_status` for a trust-pipeline rollout), every page's hash changes → mass re-chunk + re-embed across thousands of pages → 4h+ slow sync + significant OpenAI cost, even though no embedding-relevant content actually changed.

**Proposed fix** ([chengzehsu/gbrain#2, MERGED locally](https://github.com/chengzehsu/gbrain/pull/2)): add `pages.body_hash TEXT` (migration v33) hashing only body fields (title + type + compiled_truth + timeline + tags, EXCLUDING frontmatter). New status `frontmatter_only` returned when content_hash differs but body_hash matches — updates only frontmatter + hashes, skips chunking/embedding/tag-reconcile/codeRefs/chunk-upsert. `sync.ts` and `import.ts` push `frontmatter_only` slugs into `pagesAffected`/`importedSlugs` so post-sync `extractLinksForSlugs` / `extractTimelineForSlugs` still run on frontmatter-derived edges (`key_people`, `attendees`, `related`).

Codex review thread: 019df72a-22d0-7010-82ba-5d50602c4bb1. Round 1 ⛔ found 2 P1 + 1 P2 + 1 Nit — all addressed in round 2 ✅.

## Integration questions

1. Do these align with your roadmap? (especially #2, which adds a column to pages and a new ImportResult status)
2. v0.27 master has `ai/gateway.ts isAvailable('embedding')` + v35 RLS event trigger — both intersect lightly with these PRs (cherry-pick produces conflicts in `hybrid.ts` keyword-only branch + `postgres-engine.ts` migration sequence). Happy to rebase if useful, or you can lift the design from the chengzehsu PRs and integrate however fits best.
3. Migration version: my fork uses v33 for `pages_body_hash`. You'd want to renumber post-v35.

Both PRs have full test coverage and codex review trails. Code link: https://github.com/chengzehsu/gbrain/tree/master . Happy to refactor / split / squash / rebase per your preferences.

Thanks for gbrain!

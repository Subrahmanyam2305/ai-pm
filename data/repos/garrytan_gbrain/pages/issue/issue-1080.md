---
title: OpenAI/no-max_batch_tokens recipes may need per-key token sub-batching
type: issue
slug: issue-1080
createdAt: '2026-05-16T15:27:21Z'
number: 1080
state: open
labels: []
author: CaiusPrime
assignees: []
comments: 0
created_at: '2026-05-16T15:27:21Z'
url: 'https://github.com/garrytan/gbrain/issues/1080'
---
# OpenAI/no-max_batch_tokens recipes may need per-key token sub-batching

**State**: open | **Labels**: none
**Author**: CaiusPrime | **Comments**: 0

During local rebase of upgrade/v030-patched onto origin/master v0.35.1.0, we dropped the local stale-embedding conflict in favor of upstream v0.34.4+ embed architecture.\n\nKnown gap to verify: local commit 5773631 had per-slug/per-key token-budget sub-batching (~50k tokens) before calling embedBatch. Upstream now has gateway-level adaptive splitting via splitByTokenBudget, but pre-splitting only happens when a provider recipe declares max_batch_tokens. For recipes without max_batch_tokens, including the documented OpenAI fast path, embedSubBatch(texts, ...) is called once and embedBatch still count-splits at 100 texts, not token-budget-splits.\n\nTask: add a focused regression test and, if needed, port conservative per-key token sub-batching into the upstream embedOneKey path using embedBatchWithBackoff(..., { abortSignal }).\n\nContext: this was treated as a follow-up, not a rebase blocker, because upstream v0.34.4+ materially improves stale embedding with cursor pagination, source scoping, rate-limit backoff, wall-clock abort budget, and tests.

---
title: native-openai recipe ignores provider_base_urls for expansion/embedding/chat
type: issue
slug: issue-919
createdAt: '2026-05-12T15:34:39Z'
number: 919
state: open
labels: []
author: sheplergeraldo302-crypto
assignees: []
comments: 0
created_at: '2026-05-12T15:34:39Z'
url: 'https://github.com/garrytan/gbrain/issues/919'
---
# native-openai recipe ignores provider_base_urls for expansion/embedding/chat

**State**: open | **Labels**: none
**Author**: sheplergeraldo302-crypto | **Comments**: 0

## Bug Description

The `native-openai` recipe implementation in `src/core/ai/gateway.ts` does **not** read `provider_base_urls[\"openai\"]` when instantiating models for expansion, embedding, or chat. This causes `createOpenAI()` to always use the default `api.openai.com` endpoint, ignoring any custom base URL configured by the user.

## Affected Code

Three locations in `src/core/ai/gateway.ts`:

**Line ~677 (embedding):**
```typescript
const client = createOpenAI({ apiKey });
// Missing: baseURL: cfg.base_urls?.["openai"]
```

**Line ~1129 (expansion):**
```typescript
return createOpenAI({ apiKey }).languageModel(modelId);
// Missing: baseURL: cfg.base_urls?.["openai"]
```

**Line ~1332 (chat):**
```typescript
return createOpenAI({ apiKey }).languageModel(modelId);
// Missing: baseURL: cfg.base_urls?.["openai"]
```

In contrast, the `openai-compatible` implementation correctly reads the base URL via `applyOpenAICompatConfig(recipe, cfg)`.

## Impact

Users who want to use OpenAI-compatible endpoints (e.g., DashScope coding endpoint, Azure OpenAI, LiteLLM) **with the `openai:` model prefix** cannot do so. The custom base URL is silently ignored, and requests go to `api.openai.com`, causing timeouts or auth failures.

## Reproduction Steps

1. Configure `provider_base_urls: { openai: "https://coding.dashscope.aliyuncs.com/v1" }`
2. Set `expansion_model: "openai:qwen3.6-plus"` and `OPENAI_API_KEY`
3. Run `gbrain query "test"`

**Expected:** Request goes to `coding.dashscope.aliyuncs.com`
**Actual:** Request goes to `api.openai.com` → timeout (401 or 403 if key is rejected)

## Suggested Fix

Add `baseURL: cfg.base_urls?.["openai"]` to all three `createOpenAI()` calls. This makes `native-openai` consistent with how `openai-compatible` handles custom endpoints, while preserving the default `api.openai.com` when no override is set.

## Environment

- gbrain version: 0.32.0
- OS: macOS 26.2
- Engine: PostgreSQL + pgvector


---
title: Add provider_headers config so OpenRouter (and similar) traffic can be labeled
type: issue
slug: issue-725
createdAt: '2026-05-07T23:13:30Z'
number: 725
state: open
labels: []
author: PascalWagner
assignees: []
comments: 0
created_at: '2026-05-07T23:13:30Z'
url: 'https://github.com/garrytan/gbrain/issues/725'
---
# Add provider_headers config so OpenRouter (and similar) traffic can be labeled

**State**: open | **Labels**: none
**Author**: PascalWagner | **Comments**: 0

## Problem

`gbrain` doesn't pass any custom HTTP headers when calling LLM providers. For users who route through OpenRouter, this means:

- All requests show up as **\"Unknown\"** in https://openrouter.ai/logs
- No way to attribute spend to gbrain vs other apps using the same OpenRouter key
- Can't group requests by day/feature

OpenRouter's app attribution and session grouping use three headers:
- `HTTP-Referer` — app identity (e.g. `https://github.com/PascalWagner/pascal-wiki`)
- `X-Title` — app label (e.g. `gbrain: embed`)
- `X-Session-Id` — groups requests in the Sessions tab (e.g. `gbrain-2026-05-07`)

Other openai-compatible providers (LangSmith, Helicone, etc.) similarly read custom headers for telemetry.

## Proposal

Mirror the existing `provider_base_urls` config knob with a `provider_headers` knob:

```json
{
  \"provider_base_urls\": {
    \"litellm\": \"https://openrouter.ai/api/v1\"
  },
  \"provider_headers\": {
    \"litellm\": {
      \"HTTP-Referer\": \"https://github.com/me/my-brain\",
      \"X-Title\": \"my-brain\"
    }
  }
}
```

Ideally the gateway would also auto-populate `X-Title` based on the touchpoint (`embed` / `expansion` / `chat`) so users get per-touchpoint breakdowns without configuring three labels each.

## Current workaround

I'm patching `src/core/ai/gateway.ts` locally to inject the three headers in `instantiateEmbedding`, `instantiateExpansion`, `instantiateChat`. Patch maintained at https://github.com/PascalWagner/pascal-wiki/blob/main/shared/ai-tooling/patches/gbrain-openrouter-session-labels.patch — happy to convert to a proper PR.

## Version

`gbrain 0.28.3`.

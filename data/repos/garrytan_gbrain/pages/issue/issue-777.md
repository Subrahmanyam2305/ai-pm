---
title: 'proposal: allow embedding provider API keys from config for headless runtimes'
type: issue
slug: issue-777
createdAt: '2026-05-09T06:25:10Z'
number: 777
state: closed
labels: []
author: ygc3817922006-sketch
assignees: []
comments: 1
created_at: '2026-05-09T06:25:10Z'
closed_at: '2026-05-10T03:35:46Z'
url: 'https://github.com/garrytan/gbrain/issues/777'
---
# proposal: allow embedding provider API keys from config for headless runtimes

**State**: closed | **Labels**: none
**Author**: ygc3817922006-sketch | **Comments**: 1

## Problem

For local / OpenAI-compatible embedding providers, headless runtimes may not inherit shell startup env such as `~/.zshrc`.

This makes a setup work in an interactive shell but fail from agents, cron, launchd, or service contexts.

Concrete setup:

```json
{
  "embedding_model": "ollama:Qwen3-Embedding-4B-4bit-DWQ",
  "embedding_dimensions": 1536,
  "provider_base_urls": {
    "ollama": "http://localhost:8000/v1"
  },
  "embedding_api_key": "..."
}
```

The local OpenAI-compatible endpoint requires an API key. `~/.gbrain/config.json` contains `embedding_api_key`, but current `buildGatewayConfig()` only passes `env: { ...process.env }` into the AI gateway. It does not inject the file-plane `embedding_api_key` into the provider env (`OLLAMA_API_KEY`, etc.).

Result from a non-login runtime:

```text
[embed(ollama:Qwen3-Embedding-4B-4bit-DWQ)] Invalid API key
```

The same endpoint works if `OLLAMA_API_KEY` is manually exported in the process env.

## Expected

If a user stores an embedding provider key in gbrain config, gbrain should be able to use it in non-interactive / headless contexts.

Suggested behavior:

- Keep env vars highest priority.
- If env var is missing, use a file-plane config key such as `embedding_api_key` or provider-scoped keys.
- For provider-scoped keys, something like:

```json
{
  "provider_api_keys": {
    "ollama": "...",
    "litellm": "..."
  }
}
```

or preserve current simple field:

```json
{
  "embedding_api_key": "..."
}
```

## Local workaround tested

A small local patch in `src/cli.ts` fixed the issue for an `ollama:*` embedding model:

```ts
const env = { ...process.env };
if (c.embedding_api_key && c.embedding_model?.startsWith('ollama:') && !env.OLLAMA_API_KEY) {
  env.OLLAMA_API_KEY = c.embedding_api_key;
}
```

After this, `gbrain put` from the agent runtime succeeds and embeddings are written normally.

## Why this matters

This makes local embedding setups much easier to run reliably under OpenClaw / cron / launchd / background agents, where shell profile env is often absent.

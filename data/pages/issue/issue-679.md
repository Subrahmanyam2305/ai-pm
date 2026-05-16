---
title: >-
  Support subscription-backed OpenAI/Codex OAuth for embeddings instead of
  requiring OPENAI_API_KEY
type: issue
slug: issue-679
createdAt: '2026-05-06T15:47:53Z'
number: 679
state: open
labels: []
author: thecolormaroun
assignees: []
comments: 1
created_at: '2026-05-06T15:47:53Z'
url: 'https://github.com/garrytan/gbrain/issues/679'
---
# Support subscription-backed OpenAI/Codex OAuth for embeddings instead of requiring OPENAI_API_KEY

**State**: open | **Labels**: none
**Author**: thecolormaroun | **Comments**: 1

## Feature Request

Please support using a subscription-backed OpenAI/Codex OAuth provider for gbrain embeddings and semantic search, instead of requiring `OPENAI_API_KEY` and separate OpenAI API billing in every local install.

## Context

Some agent hosts, such as Hermes, can already authenticate with OpenAI through a ChatGPT/Codex OAuth flow. In that setup, normal agent chat/model calls are backed by the user's ChatGPT/Codex subscription and plan limits rather than a separate `platform.openai.com` API key.

However, gbrain currently requires `OPENAI_API_KEY` for embeddings and hybrid/semantic search. That means a user can have:

- Hermes/MCP agent replies working through OpenAI Codex OAuth / ChatGPT subscription quota
- gbrain MCP registered and usable
- local PGLite brain working
- but embeddings blocked unless they also create an API key and accept separate API billing

This is surprising from a user point of view because both paths are OpenAI-backed, but only one can use the existing subscription-backed OAuth session.

## Desired Outcome

Allow gbrain to use a non-API-key OpenAI provider for embeddings/search when the host already has an authenticated OpenAI/Codex OAuth session.

Ideally, local users could configure something like:

```sh
gbrain config set embedding_provider openai-codex
```

or:

```sh
gbrain config set embedding_provider host
```

and then `gbrain embed --stale`, `gbrain query`, dream-cycle maintenance, etc. would route embedding/model work through the host's subscription-backed provider when available.

## Possible Design Directions

- Add an `openai-codex` provider adapter for embeddings/search if the Codex OAuth surface supports the needed endpoint.
- Let gbrain delegate embedding requests to a host-provided provider bridge, e.g. Hermes/Codex OAuth, instead of directly calling the OpenAI API.
- Add an MCP/stdio provider contract where the host exposes `embed(texts)` and gbrain consumes it.
- Add a clear `embedding_provider` abstraction so users can choose `openai-api`, `openai-codex`, `host`, `local`, etc.
- If OpenAI/Codex OAuth cannot legally or technically expose embeddings, document that explicitly and suggest the best local/subscription-friendly alternative.

## Why This Matters

The current behavior adds an unexpected second billing surface for users who already pay for ChatGPT/Codex and already authenticated their agent through OAuth. For local-first personal AI setups, this makes gbrain feel less native: chat works through the subscription, but the brain's most important search feature still requires a separate API key.

A subscription-backed or host-delegated embedding provider would make gbrain much easier to adopt in Hermes/Codex-style setups, especially for users trying to keep the stack simple and low-maintenance.

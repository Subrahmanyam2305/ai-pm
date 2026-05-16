---
title: >-
  embed --all: uses OpenAI by default with no fallback when OPENAI_API_KEY is
  missing
type: issue
slug: issue-390
createdAt: '2026-04-24T06:35:24Z'
number: 390
state: open
labels: []
author: papiofficial
assignees: []
comments: 0
created_at: '2026-04-24T06:35:24Z'
url: 'https://github.com/garrytan/gbrain/issues/390'
---
# embed --all: uses OpenAI by default with no fallback when OPENAI_API_KEY is missing

**State**: open | **Labels**: none
**Author**: papiofficial | **Comments**: 0

## Bug Report

### Summary
`gbrain embed --all` silently attempts to use OpenAI embeddings even when no `OPENAI_API_KEY` is set, producing hundreds of errors instead of failing fast or using the configured embedding provider.

### Steps to Reproduce
1. Fresh brain with no OpenAI key in environment
2. Run `gbrain embed --all`
3. Observe: every page embedding fails with `The OPENAI_API_KEY environment variable is missing or empty`

### Expected Behavior
- Fail fast with a clear message if no embedding provider is configured
- Respect `embedding_provider` in config.json (e.g. `voyage`) before defaulting to OpenAI
- Or prompt user to configure an embedding provider on first run

### Environment
- OS: macOS Darwin 25.3.0 arm64
- gbrain: v0.19.0
- Config: `embedding_provider` not yet read by embed command

### Filed by
Peter Abilla (papiofficial) via OpenClaw agent

---
title: Support OpenAI API key file without requiring process env
type: issue
slug: issue-569
createdAt: '2026-05-02T12:47:22Z'
number: 569
state: closed
labels: []
author: shawnduggan
assignees: []
comments: 1
created_at: '2026-05-02T12:47:22Z'
closed_at: '2026-05-10T03:35:36Z'
url: 'https://github.com/garrytan/gbrain/issues/569'
---
# Support OpenAI API key file without requiring process env

**State**: closed | **Labels**: none
**Author**: shawnduggan | **Comments**: 1

## Problem

GBrain currently relies on `process.env.OPENAI_API_KEY` for embedding and vector query paths. That works for normal shell usage, but it is awkward and risky in agent/harness environments where the parent process also runs other OpenAI-backed tooling.

In those environments, exporting `OPENAI_API_KEY` globally can cause unrelated tools or subagents to pick up API-key auth instead of their intended auth mechanism. The safe operational pattern is to keep the API key out of the parent process environment and scope it only to GBrain embedding/query calls.

## Current workaround

Use a wrapper that sources a `0600` key file in a subshell/process tree and then execs GBrain, for example:

```bash
set -a
source ~/.openai-key.env
set +a
exec gbrain embed --stale
```

This avoids leaking the key upward to the parent process, but the key still lives in the GBrain process environment while running.

## Proposal

Add first-class support for reading the OpenAI key from a file without placing it into `process.env`, for example one or both of:

- `OPENAI_API_KEY_FILE=/path/to/openai-key.env`
- `gbrain config set openai_api_key_file /path/to/openai-key.env`

GBrain would read the file internally and pass the key directly to the OpenAI client, e.g. `new OpenAI({ apiKey })`, rather than requiring `process.env.OPENAI_API_KEY`.

## Suggested behavior

- Preserve current `OPENAI_API_KEY` behavior for compatibility.
- If both env var and key-file are set, document deterministic precedence.
- Accept either raw key files or simple env-style files containing `OPENAI_API_KEY=...`.
- Do not log the key or include it in doctor/config output except as redacted/present/missing.
- Ideally warn if the key file permissions are broader than owner-read/write.

## Why this matters

This makes GBrain safer to run alongside Codex/OpenClaw/agent harnesses that use OAuth or other non-API-key authentication, while still allowing GBrain embeddings and hybrid search to use OpenAI embeddings.


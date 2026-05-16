---
title: >-
  doctor accepts and displays bare embedding_model (no provider prefix), but
  embed command rejects same value
type: issue
slug: issue-1075
createdAt: '2026-05-16T14:18:14Z'
number: 1075
state: open
labels: []
author: bautrey
assignees: []
comments: 0
created_at: '2026-05-16T14:18:14Z'
url: 'https://github.com/garrytan/gbrain/issues/1075'
---
# doctor accepts and displays bare embedding_model (no provider prefix), but embed command rejects same value

**State**: open | **Labels**: none
**Author**: bautrey | **Comments**: 0

## Summary

`gbrain doctor` happily reads and displays `embedding_model` values that are missing the required `provider:` prefix, while `gbrain embed` rejects the same value at runtime via `parseModelId` in `src/core/ai/model-resolver.ts`. This makes config drift invisible from doctor and surprising at first embed run.

## Repro

Set `/root/.gbrain/config.json` to:

```json
{
  "embedding_model": "text-embedding-3-small",
  "embedding_dimensions": 1536,
  ...
}
```

Then:

```
$ gbrain doctor --json | jq '.checks[] | select(.name == \"embedding_provider\")'
{
  \"name\": \"embedding_provider\",
  \"status\": \"ok\",
  \"detail\": \"Skipped (no provider credentials). Model: text-embedding-3-small.\"
}
```

Doctor reports `ok` and prints the bare model id verbatim. But:

```
$ gbrain embed --stale
Model id \"text-embedding-3-small\" is missing a provider prefix.
Use format provider:model, e.g. openai:text-embedding-3-large
```

Embed bails on every page. `gbrain doctor`'s `embeddings` check then reports `warn` (coverage stagnant) but doesn't explain *why* embed is failing — the operator has to manually run embed to find out the model id is malformed.

## Why this matters

- A drifted-but-displayable model id silently breaks the entire embedding pipeline.
- The `embedding_provider` check is the natural place to surface this — it already has the model id in hand and prints it.
- Skipping the check when no credentials are present is fine; skipping validation of the *id format* when no credentials are present hides a problem you could catch statically.

## Suggested fix

In the `embedding_provider` doctor check, run `parseModelId(cfg.embedding_model)` and surface `AIConfigError` as a `warn` (or `fail`) check result before deciding whether to fall through to the credential-skip path. Same logic that `gbrain embed` already uses, just lifted into the doctor.

Optionally also: when `gbrain config set embedding_model <value>` lands a malformed id, validate at set time and refuse with the same hint string.

## Version

Hit on v0.31.3 (commit 9c60b3a). Source: `src/core/ai/model-resolver.ts:11-20` for the rejector, `src/core/embedding-dim-check.ts:113` for the hint string already in the codebase.

## Workaround

Set `embedding_model` to the canonical `openai:text-embedding-3-small`. Once the value is right, doctor displays it cleanly and embed proceeds. Filing because doctor's silence on the bad form cost us a debug cycle before we realized the format was the issue.

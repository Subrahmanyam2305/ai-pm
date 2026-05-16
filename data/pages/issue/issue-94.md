---
title: 'Plans for a Claude Code-native mode (no API keys, like gstack)?'
type: issue
slug: issue-94
createdAt: '2026-04-13T07:01:54Z'
number: 94
state: open
labels: []
author: jiongxuan
assignees: []
comments: 0
created_at: '2026-04-13T07:01:54Z'
url: 'https://github.com/garrytan/gbrain/issues/94'
---
# Plans for a Claude Code-native mode (no API keys, like gstack)?

**State**: open | **Labels**: none
**Author**: jiongxuan | **Comments**: 0

## TL;DR

Are there any plans to support a **Claude Code-native** operating mode for GBrain — where the brain runs entirely on top of Claude Code's built-in model access (skills, slash commands, sub-agents) instead of requiring users to bring their own `OPENAI_API_KEY` / `ANTHROPIC_API_KEY`?

The model here is [`gstack`](https://github.com/anthropics/claude-code) style projects: pure markdown skills + slash commands, zero API keys, zero billing setup, the user just installs Claude Code and it works.

## Why

Today's install flow (from README) requires:

```
export OPENAI_API_KEY=sk-...          # required for vector search
export ANTHROPIC_API_KEY=sk-ant-...   # optional
```

For people who already pay for Claude Code (Pro / Max / Team), bringing a second set of API keys is real friction:

- Two billing relationships instead of one
- Have to provision and rotate keys
- Onboarding stalls at "go get an OpenAI key" — the opposite of "~30 minutes to a fully working brain"
- Many Claude Code users don't have an OpenAI account at all

GBrain's own ethos docs (`docs/ethos/THIN_HARNESS_FAT_SKILLS.md`, `MARKDOWN_SKILLS_AS_RECIPES.md`) already argue that markdown skills *are* the product. A Claude Code-native mode would be the logical end state of that philosophy.

## What it might look like

- **Embeddings**: optional. Default to keyword/trigram search via PGLite (already supported as a fallback). Skip the vector path entirely unless the user opts in. Or: use a local embedding model bundled via WASM.
- **Query expansion / reranking / dream cycle**: done by Claude Code itself via skills + sub-agents, not by API calls from the CLI process.
- **Ingestion summarization, entity extraction, back-linking**: same — invoked as Claude Code skills, not via `ANTHROPIC_API_KEY`.
- **`gbrain init` mode flag**: e.g. `gbrain init --mode claude-code` that picks the keyless defaults and wires the skills accordingly.

Net effect: a user with only Claude Code installed can clone the repo, run `gbrain init`, and have a working brain with no third-party keys.

## Questions

1. Is this on the roadmap, or has it been considered and rejected? If rejected, what was the blocker (search quality without embeddings? something else)?
2. Would a community PR exploring a `--mode claude-code` path be welcome?
3. Are there constraints from the contract-first architecture (`src/core/operations.ts`) that would make this awkward?

Happy to prototype if there's interest. Thanks for the great project.

---
title: >-
  Question: canonical Hermes runtime wiring for always-on signal-detector /
  brain-ops
type: issue
slug: issue-319
createdAt: '2026-04-22T05:50:40Z'
number: 319
state: open
labels: []
author: namho-hong
assignees: []
comments: 0
created_at: '2026-04-22T05:50:40Z'
url: 'https://github.com/garrytan/gbrain/issues/319'
---
# Question: canonical Hermes runtime wiring for always-on signal-detector / brain-ops

**State**: open | **Labels**: none
**Author**: namho-hong | **Comments**: 0

## Summary

I'm trying to understand the intended Hermes-side runtime integration for the documented always-on behaviors around `signal-detector` and `brain-ops`.

From the gbrain docs, the intended contract seems clear:

- `signal-detector` fires on every message and spawns a cheap model in parallel
- `brain-ops` enforces brain-first lookup before external APIs
- `INSTALL_FOR_AGENTS.md` says to fire signal-detector on every inbound message and use brain-ops on every response
- `GBRAIN_RECOMMENDED_SCHEMA.md` says this should be wired as a hard runtime rule ("This is wiring, not discipline")

What I'm unsure about is the intended **Hermes runtime wiring pattern** that should make those guarantees real in practice.

I may be missing an existing reference path, but I couldn't find a canonical Hermes-specific integration example.

## What I tried

So far I explored three directions:

1. **Bootstrap / prompt route**
   - Load the gbrain dispatcher / always-on contract into Hermes bootstrap / system prompt
   - This preserves the intent, but seems more like prompt guidance than explicit runtime enforcement

2. **Hermes plugin route**
   - Use Hermes plugin hooks to enforce always-on behavior
   - This seems closer to runtime wiring, but I wasn't sure whether this is the intended pattern for:
     - true parallel signal detection
     - non-blocking enrichment
     - reliable observability

3. **Tool-guard route**
   - Use Hermes tool hooks to try to enforce brain-first lookup before external APIs
   - This feels plausible, but I couldn't find a reference implementation or guidance on the intended boundary / enforcement model

## Where I'm getting stuck

The main questions I still have are:

- For `signal-detector`, what is the intended Hermes-side implementation pattern for "fires on every message" + "cheap model in parallel"?
- For `brain-ops`, what is the intended enforcement mechanism for "brain-first lookup before any external API"?
- Is there a reference Hermes integration (or integration for another host agent) that shows the intended runtime architecture for these always-on behaviors?
- If not, would it make sense to add a small reference architecture / pseudocode section to the docs for host agents like Hermes?

## Why I'm asking

The docs seem intentionally strong on this point:

- these are always-on behaviors
- they should be hard runtime rules
- this is "wiring, not discipline"

That makes me think there is probably an intended host-agent implementation model beyond just loading skill text into prompts.

I may simply be looking in the wrong place, so if there is already a canonical pattern or reference implementation, a pointer would be very helpful.

If this question belongs in Hermes rather than gbrain, I'm happy to move or cross-post it.


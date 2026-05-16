---
title: How should agents implement "every_inbound_message" on Claude Code?
type: issue
tags:
  - issue
---
# How should agents implement "every_inbound_message" on Claude Code?

**State**: closed | **Labels**: none
**Author**: xaviroblessarries | **Comments**: 1

## Question

`docs/guides/operational-disciplines.md` defines Discipline #1 as:

```
on every_inbound_message(message):
    # No exceptions...
```

`INSTALL_FOR_AGENTS.md` Step 5 reinforces: "fire this on EVERY inbound message." `skills/signal-detector/SKILL.md` declares itself `always-on`.

The *what* is clear. I can't find the *how* for Claude Code anywhere in the repo (grepped `docs/`, `skills/`, `INSTALL_FOR_AGENTS.md`, `docs/mcp/CLAUDE_CODE.md`): no mention of `UserPromptSubmit` hooks, `settings.json`, or any auto-invoke mechanism.

In practice, leaving it to "agent discipline" means Claude forgets to spawn signal-detector most turns, and the always-on guarantee silently breaks.

## What's the canonical pattern?

A few options I can think of, none of which I've seen documented:

1. A `UserPromptSubmit` hook in `~/.claude/settings.json` that injects "spawn signal-detector subagent in parallel" into every turn.
2. A wrapper script around `claude` that pre-processes each message.
3. Something gbrain ships (or plans to ship) that I missed.
4. Accept that it's soft discipline and document the trade-off explicitly.

Is there an official recommendation? Happy to PR docs once I know which direction is canonical.

## Setup

Thin-client install: macOS, no local engine, MCP → `gbrain serve --http` on Railway → Supabase. gbrain v0.35.0.0.

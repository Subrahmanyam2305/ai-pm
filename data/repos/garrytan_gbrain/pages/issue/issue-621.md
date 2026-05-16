---
title: Make dream synthesis and subagent LLM calls provider/helper-friendly
type: issue
slug: issue-621
createdAt: '2026-05-04T21:02:00Z'
number: 621
state: open
labels: []
author: shandutta
assignees: []
comments: 2
created_at: '2026-05-04T21:02:00Z'
url: 'https://github.com/garrytan/gbrain/issues/621'
---
# Make dream synthesis and subagent LLM calls provider/helper-friendly

**State**: open | **Labels**: none
**Author**: shandutta | **Comments**: 2

## Summary

While enabling GBrain dream synthesis in an automated environment, I hit a few places where the current implementation assumes a direct Anthropic SDK/API-key path and short argv-sized prompts. I patched these locally to make dream synthesis and subagent workers run through an existing local LLM route, and wanted to file the changes upstream so they can be generalized cleanly.

## Motivation

GBrain's dream engine is most useful when it can run unattended from existing agent infrastructure. In that environment, the system may already have a working LLM route/provider configured, but may not expose `ANTHROPIC_API_KEY` directly to the GBrain process or systemd worker.

The current behavior made a few otherwise-valid paths fail or degrade:

- `dream --phase synthesize` significance judging is coupled to direct Anthropic client construction.
- subagent/minion workers are also coupled to direct Anthropic unless a client is injected in-process.
- long transcript prompts can be too large or fragile when passed as a CLI argv string to a helper.
- service/worker environments may have a stripped `PATH`, so helper CLIs can be missing even though they work interactively.
- reverse-writing synthesized pages from child jobs can miss slugs depending on whether tool input is stored as a JSON object or JSON string.

## Local changes that worked

I made local patches that validated the desired behavior:

1. **Provider/helper fallback for synthesize significance judging**
   - Keep the existing Anthropic SDK path when `ANTHROPIC_API_KEY` exists.
   - Otherwise call a local LLM helper and adapt the output to the minimal Anthropic-like `messages.create` response shape expected by the existing code.

2. **Provider/helper fallback for subagent workers**
   - Keep Anthropic SDK when directly configured.
   - Otherwise route subagent prompts through the same local helper.
   - Add a PATH guard so detached/systemd workers can find the helper CLI.

3. **Prompt-file support for long prompts**
   - Instead of passing large prompts as argv, write the prompt to a temporary file and pass `--prompt-file <path>` to the helper.
   - This made long dream synthesis prompts much more reliable under unattended workers.

4. **Synthesis prompt size cap**
   - Cap transcript content in the synthesis prompt to keep downstream jobs stable.
   - The corpus file still remains the source; this only bounds a single job prompt.

5. **Reverse-write slug collection fix**
   - `subagent_tool_executions.input` may be a JSON object or a JSON string containing JSON.
   - The local query now handles both forms before extracting `slug`, so markdown reverse-write catches the pages that were actually created by child jobs.

## Validation

After these local changes:

- `bun run typecheck` passed.
- `gbrain dream --phase synthesize --dry-run --json` ran without a direct Anthropic key present.
- A real synthesize pass over a cleaned Hermes/OpenClaw-style transcript corpus completed successfully.
- Result: 1 transcript processed, 4 pages written, 4 reverse-written markdown files, summary slug created.
- Autopilot/service path is active with one worker and native cooldown working.

## Proposed upstream shape

Rather than upstreaming a Hermes-specific helper, I think the clean version is one of:

- A small LLM client abstraction used by both dream synthesis and minion/subagent handlers.
- Configurable command/provider fallback for `messages.create`-style calls.
- Prompt passing via stdin or prompt files for any external helper/provider command.
- More robust service environment handling for helper binaries.
- Reverse-write slug extraction that supports both JSON object and JSON-string stored tool input.

## Environment

- GBrain: `0.26.6`
- Runtime: Bun/TypeScript
- Use case: unattended dream synthesis over cleaned transcript corpus

Happy to turn the local patch into a PR if this direction makes sense.

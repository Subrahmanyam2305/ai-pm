---
title: >-
  Question: how to verify a complete 100% deployment — what commands should work
  in v0.9.2 vs v0.12?
type: issue
slug: issue-322
createdAt: '2026-04-22T07:05:54Z'
number: 322
state: closed
labels: []
author: maxkandel99-arch
assignees: []
comments: 1
created_at: '2026-04-22T07:05:54Z'
closed_at: '2026-04-22T07:55:47Z'
url: 'https://github.com/garrytan/gbrain/issues/322'
---
# Question: how to verify a complete 100% deployment — what commands should work in v0.9.2 vs v0.12?

**State**: closed | **Labels**: none
**Author**: maxkandel99-arch | **Comments**: 1

## Context

I'm deploying GBrain on OpenClaw (Windows, PGLite, Bun) and want to confirm I'm implementing the full system correctly.

## What I've done

1. Installed via `git clone` + `bun install` + `bun link` — got **v0.9.2**
2. Ran `gbrain init` — PGLite, schema v4 ✅
3. Set up brain repo at `C:\Users\Admin\brain` with all 20 directories + READMEs
4. Registered 4 cron jobs (daily briefing, sync, inspect, weekly maintenance)
5. Dream cycle script created (凌晨 2:00)
6. Verified all core CLI commands work: `put`, `get`, `search`, `query`, `link`, `backlinks`, `graph`, `timeline-add`, `tag`, `report`, `doctor`, `health`

## My questions

**Q1: Version mismatch — which features are v0.9.2 vs v0.12?**

Your INSTALL_FOR_AGENTS.md (master) references commands that don't exist in v0.9.2:

| Command in INSTALL_FOR_AGENTS.md | Exists in v0.9.2? |
|---|---|
| `gbrain extract links --source db` | ❌ Unknown command |
| `gbrain extract timeline --source db` | ❌ Unknown command |
| `gbrain repair-jsonb` | ❌ Unknown command |
| `gbrain jobs smoke` | ❌ Unknown command |
| `gbrain post-upgrade` | ❌ Unknown command |
| `gbrain graph-query <slug>` | ✅ Works |
| `gbrain check-update --json` | ❌ Unknown command |

Are these v0.11/v0.12 features? Should I upgrade to get them?

**Q2: Step 4.5 — backfilling the knowledge graph**

The INSTALL_FOR_AGENTS.md says to backfill typed-link graph with commands that don't exist in v0.9.2. Should I just skip this step on a fresh/empty brain? Or is there a v0.9.2 equivalent?

**Q3: signal-detector — what exactly should fire on every message?**

The README says signal-detector fires on every message in parallel. I'm unclear on:
- Should this run as a pre-hook (blocking) or fire-and-forget (non-blocking)?
- What counts as "original thinking" vs. general entity extraction?
- For OpenClaw on Windows: what is the best execution pattern? A pre-response PowerShell script? A cron scanning sessions? An MCP hook?

**Q4: brain-ops — what does "brain-first lookup" actually check?**

Should I check for every person/company mentioned, or only when about to call an external API? Is the minimum lookup `gbrain search` (keyword) or `gbrain query` (hybrid)?

**Q5: Verification on a fresh/empty brain**

On a fresh brain (0 pages), which of the 8 verification checks matter most? Check 4 (live sync) and Check 7 (knowledge graph) both require existing data. Should I create test pages first?

**Q6: Is there a changelog or upgrade guide?**

I can't find what changed between v0.9.2 → v0.11 → v0.12. Would a CHANGELOG.md or UPGRADE.md be possible?

## Why I'm asking

My goal is 100% deployment parity with your system. I've read all the docs in `~/gbrain/docs/` and `~/gbrain/skills/`, but the version mismatch makes it hard to know what's missing vs. what's a newer feature.

Happy to write up a complete Windows/OpenClaw deployment guide if we figure this out.


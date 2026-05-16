---
title: >-
  [Bug] Always-on conventions don't fire on Claude Code — install missing hook
  layer
type: issue
slug: issue-429
createdAt: '2026-04-25T21:19:41Z'
number: 429
state: open
labels:
  - bug
author: Sihui
assignees: []
comments: 1
created_at: '2026-04-25T21:19:41Z'
url: 'https://github.com/garrytan/gbrain/issues/429'
---
# [Bug] Always-on conventions don't fire on Claude Code — install missing hook layer

**State**: open | **Labels**: bug
**Author**: Sihui | **Comments**: 1

**What happened?**

gbrain documents three always-on conventions that are supposed to fire automatically on every Claude Code session:
1. **Signal detection on every inbound message** (`skills/signal-detector/SKILL.md`)
2. **Brain-first lookup before external APIs** (`skills/conventions/brain-first.md`)
3. **Quality conventions on every brain write** (`skills/conventions/quality.md`)

The `skills/setup/SKILL.md` Phase D ("Brain-First Lookup Protocol") and Phase E ("Load the Production Agent Guide") describe these as conventions to **inject into AGENTS.md or CLAUDE.md** — i.e. as written instructions the agent is supposed to read and follow. The `INSTALL_FOR_AGENTS.md` Step 5 says "Read `~/gbrain/skills/RESOLVER.md`. Save this to your memory permanently."

But Claude Code's actual enforcement primitive is **hooks in `~/.claude/settings.json`** (UserPromptSubmit / PreToolUse / PostToolUse). The setup skill never touches settings.json. There's no `gbrain` command that writes hook entries.

So the conventions rely on the agent reading documentation and remembering to apply it — which is unreliable across sessions and across different Claude Code instances. The conventions are *documented* but not *automated*.

**What did you expect?**

A `gbrain setup-claude-code` command (or equivalent in `gbrain init`/`gbrain setup`) that writes appropriate hook entries to `~/.claude/settings.json` so the always-on conventions are enforced mechanically:

- `UserPromptSubmit` hook → capture user message via signal-detector + (optionally) inject brain-priors into context
- `PreToolUse` hook on `WebSearch`/`WebFetch`/`Agent` → run `gbrain search` against the query and inject results before the external call
- `PostToolUse` hook on `Edit`/`Write` to a brain-repo path → trigger `gbrain sync`
- `PostToolUse` hook on `mcp__gbrain__put_page` → lint freshly-written pages against `quality.md` (citations, cross-links, output-rules)

The shipped hooks could be standard scripts at `~/.gbrain/hooks/` that delegate to `gbrain` CLI commands. Users could override them by editing the scripts, and the hook entries in `settings.json` would be small one-liners (`type: command, command: ~/.gbrain/hooks/<name>.sh`).

This would close the documented-vs-enforced gap that makes "the brain compounds automatically" a *contract* rather than a *promise*.

**Steps to reproduce**

1. Fresh install per `INSTALL_FOR_AGENTS.md`: clone, `bun install`, `bun link`, `gbrain init`.
2. Add gbrain MCP: `claude mcp add gbrain -- gbrain serve`.
3. Read `CLAUDE.md` (or whatever AGENTS.md is in scope) — describes always-on signal detection, brain-first lookup, quality conventions.
4. Open a Claude Code session in the project.
5. Send a message that mentions a person ("I talked to Pedro yesterday about the deal").
6. Observe: nothing automatically fires. No signal capture, no brain page update, no entity extraction. The agent might or might not handle it correctly depending on whether it remembers the convention.
7. Use `WebSearch` to research a topic the brain already has a page for.
8. Observe: agent calls WebSearch directly without first running `gbrain search`. The brain-first convention is documented but not enforced.

**Environment**

- gbrain version: `0.20.4`
- OS: macOS 26.3 (arm64) — applies to any platform where Claude Code runs
- Bun version: `1.3.13`
- Database: not engine-specific. The gap is in the install/setup layer, independent of PGLite/Postgres/Supabase.

**`gbrain doctor --json` output**

Not directly relevant — this is about the install/integration layer, not the brain database. doctor passes; the missing piece is hook wiring on the Claude Code side. (Doctor output available on request if helpful.)

---

**Workaround in use**

Built 7 hooks manually:

| Hook | Event | Convention enforced |
|---|---|---|
| `gbrain-signal-capture.sh` | UserPromptSubmit | Capture every user message + nudge for processing |
| `gbrain-brain-priors.sh` | UserPromptSubmit | Run `gbrain search` against message; inject high-relevance hits |
| `gbrain-claim-audit.sh` | UserPromptSubmit | Detects capability/effort questions; reminds Claude to verify against source |
| `gbrain-brain-first.sh` | PreToolUse on WebSearch/WebFetch/Agent | Run `gbrain search` against tool query; inject brain hits |
| `gbrain-minion-routing.sh` | PreToolUse on Agent | Read `~/.gbrain/preferences.json#minion_mode`; inject mode info |
| `gbrain-sync-after-edit.sh` | PostToolUse on Edit/Write | Auto-sync brain markdown repo |
| `gbrain-quality-lint.sh` | PostToolUse on `mcp__gbrain__put_page` | Lint for citations, cross-links, slop, placeholder dates |

Plus a shared `~/.claude/hooks/lib/gbrain-project-check.sh` that all hooks source for project-membership detection.

Each hook fires deterministically; the hook output (text injected into Claude's context) is the convention reminder. Compliance is then up to Claude, but the trigger is mechanical.

**Why this is fragile as a workaround**

- Every gbrain user has to rebuild this from scratch
- Hook scripts may drift from gbrain's evolving conventions (e.g. v0.21 might add a new always-on skill)
- No standard place for the community to share hook designs

**Proposed fix**

`gbrain setup-claude-code` (could run automatically as part of `gbrain init` or be a separate phase in `setup` skill):

1. Detects Claude Code installation (`~/.claude/settings.json` exists).
2. Writes a set of standard hook scripts to `~/.gbrain/hooks/` (e.g., `signal-capture.sh`, `brain-first.sh`, etc.) that delegate to `gbrain` CLI subcommands (`gbrain capture-signal`, `gbrain search`, etc.).
3. Adds hook entries to `~/.claude/settings.json` referencing those scripts. Backs up existing settings first.
4. Provides `gbrain setup-claude-code --uninstall` to remove cleanly.
5. (Optional) gbrain ships a `gbrain capture-signal` and `gbrain quality-lint` CLI subcommand surface that the hook scripts wrap, so users can also use them outside hooks.

The integration mirrors how `gbrain autopilot --install` already writes a launchd plist for ongoing maintenance. This would do the same for Claude Code's hook surface.

**Happy to send a PR** if this approach sounds right. Want to confirm:
- Hook script location (`~/.gbrain/hooks/` vs bundled in `~/gbrain/hooks/templates/`)
- Whether to wrap as new `gbrain` CLI subcommands (`gbrain capture-signal`, etc.) or keep the hook scripts as direct `gbrain search` / `gbrain put` callers
- Behavior on `gbrain upgrade` — should existing user-edited hook scripts be left alone or updated?

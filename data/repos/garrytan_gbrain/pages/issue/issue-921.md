---
title: >-
  Migration v0.32.2 silently reports status=failed at the CLI surface — no
  actionable error detail
type: issue
slug: issue-921
createdAt: '2026-05-12T16:17:04Z'
number: 921
state: open
labels: []
author: WilliamCourterWelch
assignees: []
comments: 0
created_at: '2026-05-12T16:17:04Z'
url: 'https://github.com/garrytan/gbrain/issues/921'
---
# Migration v0.32.2 silently reports status=failed at the CLI surface — no actionable error detail

**State**: open | **Labels**: none
**Author**: WilliamCourterWelch | **Comments**: 0

## Bug

When migration `v0.32.2` ("facts join the system-of-record") fails any of its phases, the CLI output is:

```
=== Applying migration v0.32.2: Facts join the system-of-record — your hot memory now lives in markdown, indexed by the DB ===

=== v0.32.2 — facts join the system-of-record invariant ===

Migration v0.32.2 reported status=failed.
```

That's it. No mention of which phase failed (A schema / B fence_facts / C verify), no detail string, no recovery hint. The actual error detail is collected by the orchestrator into `OrchestratorResult.phases[*].detail` (see `src/commands/migrations/v0_32_2.ts:154-198` for the most operator-relevant case: "source X has uncommitted changes in <path>. Commit or stash, then re-run.") — but this never reaches the user.

Worse: after 3 consecutive partials with no completion, doctor flags the migration as WEDGED and recommends `gbrain apply-migrations --force-retry 0.32.2`. But force-retry plus another `apply-migrations --yes` reproduces the exact same silent failure, putting the user in a debugging loop with no signal.

## Repro

```bash
# In any git repo registered as a gbrain code source
cd /path/to/repo
git status --porcelain  # has ANY untracked file or modification
gbrain apply-migrations --yes
# Output: "Migration v0.32.2 reported status=failed." — no detail
```

Root cause discoverable only by reading `src/commands/migrations/v0_32_2.ts` directly.

## Suggested fix

In `apply-migrations.ts`'s runner, after calling each migration's orchestrator, print the `phases` array's failure detail before writing to the ledger:

```ts
if (result.status === 'failed' || result.status === 'partial') {
  for (const phase of result.phases) {
    if (phase.status === 'failed') {
      console.error(`  Phase ${phase.name}: FAILED`);
      console.error(`    ${phase.detail ?? '(no detail)'}`);
    }
  }
}
```

Same `--yes` behavior, just surfaces what the orchestrator already collected. No new schema, no new fields — just print what's already in the in-memory `OrchestratorResult`.

Bonus: if a phase's detail string contains an actionable recovery command (e.g. "Commit or stash, then re-run"), highlight it as a fix hint with a leading `→`.

## Env

- macOS 26.3
- gbrain 0.33.0 (also reproed on 0.27.0)
- The specific failure that prompted this report: untracked `.gbrain-source` in the code source's local_path triggered Phase B's `isLocalPathDirty()` check, but the user only saw "status=failed". (Filed as a separate issue.)

---
title: >-
  feat(doctor): surface daemon silent-failure modes — per-cycle failure rate,
  cycle-failure-cap count, autopilot.err fingerprints
type: issue
slug: issue-466
createdAt: '2026-04-27T04:21:17Z'
number: 466
state: closed
labels: []
author: notjbg
assignees: []
comments: 1
created_at: '2026-04-27T04:21:17Z'
closed_at: '2026-05-10T03:34:44Z'
url: 'https://github.com/garrytan/gbrain/issues/466'
---
# feat(doctor): surface daemon silent-failure modes — per-cycle failure rate, cycle-failure-cap count, autopilot.err fingerprints

**State**: closed | **Labels**: none
**Author**: notjbg | **Comments**: 1

## The blind spot

I just spent a session diagnosing an 8-day silent failure of my autopilot daemon. Two specific bugs were involved (PRs #464 and #465 in flight). But the more interesting finding is structural: **gbrain has no diagnostic surface that knows the daemon is broken** when something silently degrades.

For 8 days the daemon was in a wedged-and-respawning loop. The whole time:

- `gbrain autopilot --status` returned the cheerful `Last log: [cycle] score=67 elapsed=1s next=150s`
- `gbrain doctor` reported **90/100 healthy** with only cosmetic resolver-routing warnings
- No alarm anywhere

The actual story was buried in `~/.gbrain/autopilot.err` (3.4 MB) and `~/.gbrain/autopilot.log`: 2,488 per-page embed failures, 54 `Autopilot stopping (cycle-failure-cap)` exits, ~70 pool-saturation errors, ~85 cascading parse errors.

## Concrete blind spots in current observability

1. **Status-success-with-zero-work is indistinguishable from success-with-real-work.** Cycle exits status=success with `chunks_embedded: 0` whether the embed phase found 0 stale pages OR found 43 stale pages and failed to embed every one of them. Per-page embed errors are caught and warn-logged at the per-page level; the cycle never sees them.

2. **launchd-respawn loops are invisible.** With `KeepAlive = true`, every `cycle-failure-cap` exit silently respawns the daemon ~10 s later. There's no count of recent respawns anywhere, and `gbrain autopilot --status` reads from the live process so it always looks fresh. 54 exits in 8 days is a strong signal — but only if you know to grep for it.

3. **autopilot.err is never read by anything in gbrain.** Doctor introspects the DB and skill files. It doesn't open any log files written by daemons. So the dominant error class — whatever's eating most cycles — never surfaces.

4. **Per-phase failure rates aren't computed.** `runCycle` returns a `CycleReport` with phase results, but failures within a phase that get warn-logged-and-continued (the embed-per-page pattern, sync-failed-files, extract LLM-call timeouts) don't roll up into a phase-level failure rate.

## Proposed: a `daemon_health` doctor check

A new doctor check that walks recent daemon state and surfaces silent-degradation patterns. Sketch:

```
[OK]   daemon_health: autopilot up 4d 12h, last 100 cycles all green, no recent cap-outs
[WARN] daemon_health: 7 of last 20 cycles found stale chunks but embedded 0
       → tail ~/.gbrain/autopilot.err for "OPENAI_API_KEY missing" or similar
[ERROR] daemon_health: 12 cycle-failure-cap exits in last 24h
        → fingerprint: "config.poolSize" (PR #465) — running v0.22.1 or v0.22.2?
```

Concrete signals to compute:

- **Per-phase failure rate over last N cycles.** If `embed` consistently finds N chunks > 0 and embeds 0, that's a flag regardless of `status=success`. Threshold something like "WARN if >3 of last 10 cycles, ERROR if >5 of last 20."
- **`Autopilot stopping (cycle-failure-cap)` count from the last 24h of autopilot.log.** >0 is WARN, ≥3 ERROR.
- **autopilot.err tail fingerprinting.** Build a small library of known-error regexes (env-missing, pool-saturation, reconnect-undefined, prepared-statement-not-found, MaxClientsInSessionMode, etc.) and surface the dominant fingerprint with count + last-seen.
- **Worker exit `likely_cause` from v0.22.1's MinionSupervisor.** It already classifies (`oom_or_external_kill` / `runtime_error` / etc.) — surface the rolling distribution.

The doctor philosophy in CLAUDE.md says the v0.14.2 `schema_version=0` check fails loudly precisely because it caught the `bun install -g` footgun (#218). This is the same class of fix: turn a silent operational failure into a loud doctor warning so the next person sees it within one `gbrain doctor` invocation, not 8 days in.

## Why I think it's worth doing

The whole pitch of `gbrain doctor` is being the canonical "is my brain healthy" surface. Right now it's good at DB-level invariants (schema version, JSONB integrity, embed coverage, MECE / DRY skill checks) but blind to daemon operational health. Most user-visible problems with a self-running brain are operational, not data-integrity.

PRs #464 and #465 fix two specific bugs. This issue is defense-in-depth for the next class of silent-failure bugs that nobody has hit yet. (And if doctor catches them, contributors have a much easier time filing actionable bug reports — "doctor said X" is way better than "feels slow.")

## Related work

- PR #464 — autopilot wrapper cd-into-repo (Bun .env auto-load)
- PR #465 — autopilot reconnect using engine.reconnect() instead of broken connect()

Both demonstrate the silent-failure class this issue is about. Either or both fixes could have been caught much earlier with the proposed `daemon_health` check.

## Questions before I'd take a stab

Happy to draft a PR if there's interest. Would want a quick sanity check on:

1. **New check vs extend existing.** Is `daemon_health` the right shape, or should this fold into an existing check (e.g., extend `embed_coverage` with rate-over-time)?
2. **Where to store fingerprints.** Hardcoded list in `src/commands/doctor.ts`? Pluggable JSON file? Skill-defined?
3. **Log-tail philosophy.** Tail bytes (last N KB)? Tail by line count? Track a bookmark like sync does so doctor only re-scans new content?
4. **Fast vs full mode.** `gbrain doctor --fast` should presumably skip log-tailing (it's I/O); only full mode does the deep walk.

Whatever direction makes sense, happy to iterate.

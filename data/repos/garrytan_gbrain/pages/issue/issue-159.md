---
title: skills loaded without integrity verification
type: issue
slug: issue-159
createdAt: '2026-04-16T19:01:10Z'
number: 159
state: open
labels: []
author: garagon
assignees: []
comments: 0
created_at: '2026-04-16T19:01:10Z'
url: 'https://github.com/garrytan/gbrain/issues/159'
---
# skills loaded without integrity verification

**State**: open | **Labels**: none
**Author**: garagon | **Comments**: 0

## Summary

Skills are the highest-leverage surface in gbrain. A line in `skills/conventions/quality.md` or `skills/signal-detector/SKILL.md` doesn't tweak one code path; it tells the agent how to read every incoming message, or how to cite every source, or which model to route to. The resolver reads those files at runtime and hands their contents to the agent as-is.

There's nothing in the load path that verifies those files match what was reviewed. No checksum, no signature, no lockfile, no "known-good" list. Any process that can write under `skills/` changes the agent's behavior with zero audit trail — a merged PR, a local edit, a dependency bug, a future package manager that normalizes line endings, a compromised developer machine. `gbrain doctor` passes, `bun test` passes (skills-conformance only checks structure, not content), and the agent silently starts following whatever is on disk.

This isn't a live exploit. There's no specific way to forge the content today. It's a design gap in the supply chain: the trust boundary sits at "whatever the filesystem hands us" and there's no check between review-time state and runtime state.

## Why it's worth closing now

Three of the earlier audit findings in this same round (PR #156 path traversal in the resolver, PR #155 RCE via `transcription.ts` fed by ingest-skills, the recent pattern of docs-only PRs that target skill files) are all shaped like: touch a string in a skill file, influence agent behavior. Content integrity is the layer that would have caught them all before the first `readFileSync`. It also gives `gbrain doctor` a surface to report drift from the last reviewed state, which is useful even when the cause is benign (a line-ending normalization on Windows, a careless `sed` in a maintenance script).

## Proposed approaches

Three options, not mutually exclusive. Leaning (1) because it's the smallest footprint.

### 1. `skills/skills.lock` with a hash per shipped file

- At release time, compute SHA-256 over every file under `skills/` (SKILL.md, conventions, yaml, manifest, RESOLVER.md).
- Commit the hash list as `skills/skills.lock`.
- `checkResolvable` (and optionally `gbrain doctor`) reads `skills.lock` at start, re-hashes each referenced file, and surfaces mismatches as a new `integrity_violation` issue in the report.
- `gbrain ship` (or wherever `/ship` lives) regenerates the lock before tagging a release, so the lock tracks whatever the maintainer actually approved.

Blast radius: one new file, one new issue type on the report, no behavior change on pass. Agents hitting a mismatched file get a loud error instead of a silent policy change.

### 2. Content-addressed references in `manifest.json`

- Add an optional `sha256` field to each manifest entry.
- At load time, if `sha256` is present, the resolver verifies it matches the file on disk.
- Older manifests without the field keep working (opt-in, no breakage).

Same guarantee as (1) scoped to entries the maintainer chooses to pin. Smaller than (1), but doesn't cover `conventions/` or `RESOLVER.md` unless they go in the manifest too.

### 3. Git-attribute-based gate

- Mark `skills/**` as a path that requires a signed commit / signed tag before release.
- CI step that verifies the HEAD commit is signed by a known key before publishing.

Strongest, but lives outside the code and depends on the release pipeline. Best as a complement to (1) or (2) rather than a replacement.

## What I'd file against if chosen

Happy to send a PR for (1) once a design is picked. The code surface is:
- new `src/core/skills-integrity.ts` (hash generator + verifier, ~60 LOC)
- new issue type on `ResolvableIssue`: `'integrity_violation'`
- new hook in `checkResolvable` after `manifest` load, before the existing passes
- new release helper: `bun run generate-skills-lock` writes `skills/skills.lock`
- test/ coverage: positive + negative case per skill, plus a "deliberate mismatch" test

No behavior change for users on a clean tree. First-run after update generates the lock locally if absent (or we treat absence as "not yet enforced" and only verify when the lock exists).

## Out of scope for this issue

- Signing (covered partially by (3) above, separate discussion)
- Verifying skills fetched from external sources (not a current feature)
- Runtime monitoring of skill mutations (separate problem)

## References

No public PoC and no urgency — this is a latent gap, not an active exploit. Happy to discuss the design on the issue or async, and happy to defer if the release-tag workflow lands first (since tags+lockfile compose naturally).


---
title: Add structural upgrade-path test to catch the bootstrap-gap class at PR time
type: issue
tags:
  - issue
---
# Add structural upgrade-path test to catch the bootstrap-gap class at PR time

**State**: open | **Labels**: none
**Author**: joshwilks111-max | **Comments**: 0

## Background

The hand-maintained `REQUIRED_BOOTSTRAP_COVERAGE` array in `test/schema-bootstrap-coverage.test.ts` exists because the bootstrap-gap class has wedged 11 times across 6 schema versions per its own docstring (#239, #243, #266, #357, #366, #374, #375, #378, #395, #396 — and the wave I'm landing in PR #PRNUM closes #974, #1018, #820 column half, and one new column not yet ticketed).

The v0.28.5 A2 structural test (`parseIndexColumnReferences`) catches new `CREATE INDEX` columns at PR time — for **fresh installs**. It can't catch the **upgrade-path** failure because:

- It asks "is column X in the current `CREATE TABLE` body OR added by bootstrap?"
- It does NOT ask "does bootstrap handle the case where the live brain's table doesn't have column X yet?"

Fresh installs always have the column (`CREATE TABLE` is the source of truth). Upgrades from older brains hit the wedge because their existing `content_chunks` / `files` / `oauth_clients` table predates the column, and `CREATE TABLE IF NOT EXISTS` in SCHEMA_SQL skips it (table already exists), then `CREATE INDEX` fires against the column-missing real table.

## Proposal

Add a structural test that simulates each historical brain shape, runs `applyForwardReferenceBootstrap()`, and asserts SCHEMA_SQL replay succeeds.

Two design sketches (open for discussion):

### Option A — Snapshot-based

Maintain a directory of historical schema dumps (one per "interesting" version: pre-v0.13, pre-v0.18, pre-v0.26, pre-v60, etc.). Test loads each snapshot into a fresh PGLite, runs `initSchema()`, asserts version reaches `LATEST_VERSION`. Snapshots become the historical "ground truth."

- **Pro:** matches the actual production state of brains stuck at those versions.
- **Pro:** catches every column drift, not just CREATE INDEX-referenced ones.
- **Con:** snapshots are large (~500KB-1MB per version after compress); needs maintenance discipline.

### Option B — Replay-based

Walk the `MIGRATIONS` array forward from version 0, stopping at each interesting version boundary, then attempt `initSchema()` from that point. Assert each transition succeeds.

- **Pro:** zero new artifacts to maintain; uses the same migration definitions that production runs.
- **Pro:** automatically covers every schema version, not just hand-picked ones.
- **Con:** slower (each test transitions through every prior migration).
- **Con:** doesn't catch the case where a real production brain has hand-mutated state that doesn't match what migrations produced.

### Why this matters

The current pattern is reactive: bootstrap-gap is found by a user when their brain wedges, ticket is filed, fix lands. The goal of the structural test is to make the gap detectable at PR time when a new column-with-index is added to the schema blob, BEFORE any user hits it.

## Out of scope for the PR that filed this

PR #PRNUM is the focused fix wave (5 missing probes, ~200 LOC + tests). A structural upgrade-path test is a separate ~200-400 LOC change with its own design decisions. Filing here so the insight isn't lost.

## Related

- PR #PRNUM (closes #974, #1018, partial #820, and the content_chunks issue diagnosed in #ISSUEA)
- The 11-incident docstring at the top of `test/schema-bootstrap-coverage.test.ts`


---

## Related

- [[issue-974]]
- [[issue-243]]
- [[issue-266]]
- [[issue-357]]
- [[issue-366]]
- [[issue-374]]
- [[issue-375]]
- [[issue-378]]
- [[issue-395]]
- [[issue-396]]
- [[issue-1018]]
- [[issue-820]]

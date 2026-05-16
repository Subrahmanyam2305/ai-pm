---
title: 'v0.22.16: extract data-loss + display bugs (4 defects with repro)'
type: issue
slug: issue-531
createdAt: '2026-04-30T09:56:50Z'
number: 531
state: open
labels: []
author: mayazbay
assignees: []
comments: 0
created_at: '2026-04-30T09:56:50Z'
url: 'https://github.com/garrytan/gbrain/issues/531'
---
# v0.22.16: extract data-loss + display bugs (4 defects with repro)

**State**: open | **Labels**: none
**Author**: mayazbay | **Comments**: 0

## Summary

After upgrading gbrain v0.10.1 → v0.22.16, **four observable defects**, one of which is data-loss not just display:

1. **`get_health.link_coverage` returns 0** despite `get_stats.link_count > 0` (display bug)
2. **`get_health.timeline_coverage` returns 0** despite `get_stats.timeline_entry_count > 0` (display bug)
3. **`gbrain doctor` recommends `Run: gbrain link-extract && gbrain timeline-extract`**, but those commands don't exist in v0.22.16. The actual command is `gbrain extract <links|timeline|all>`. (CLI/doctor-message inconsistency)
4. **`gbrain extract all` loses timeline entries silently due to a missing schema constraint.** Stderr emits: `batch error (27 timeline rows lost): there is no unique or exclusion constraint matching the ON CONFLICT specification`. The final-line summary `Done: 0 timeline entries from 501 pages` is misleading — partial earlier batches DO land (timeline_entry_count went from 1948 → 2056, +108 in this run), but 27 from the failing batch are dropped on the floor with no retry. **This is data-loss, not display.** (HIGH severity)

## Repro steps (all from a v0.22.16 install with a populated brain)

```bash
# 1. Confirm DB has links + timeline entries
gbrain stats | jq '{link_count, timeline_entry_count}'
# {"link_count": 6057, "timeline_entry_count": 1948}

# 2. Confirm health surface reports both as 0%
gbrain health | jq '{link_coverage, timeline_coverage}'
# {"link_coverage": 0, "timeline_coverage": 0}

# 3. Confirm doctor recommends the stale CLI
gbrain doctor --json | jq '.checks[] | select(.name == "graph_coverage")'
# {"name":"graph_coverage", "status":"warn", "message":"Entity link coverage 0%, timeline 0%. Run: gbrain link-extract && gbrain timeline-extract"}

# 4. Confirm the recommended commands don't exist
gbrain link-extract
# Unknown command: link-extract
gbrain timeline-extract
# Unknown command: timeline-extract

# 5. Confirm correct command DOES exist
gbrain --help | grep -A1 'extract '
# extract <links|timeline|all>       Extract links/timeline (idempotent)
```

## Hypothesis (root cause guesses)

**For (1) and (2):** the v0.10.x → v0.22.x migration likely renamed/recomputed how `link_coverage` and `timeline_coverage` are derived in the `get_health` query. Either:
- The aggregation query in `get_health` reads from a column that's now empty (migration moved data to a new table/column without updating the rollup query)
- The denominator changed (e.g. now divides by total page count vs. eligible page count, both fields need wiring up)
- The percentage rollup is computed only on a subset of pages and the subset is empty

**For (3):** doctor's recommendation text was hard-coded with the v0.10.x command names. v0.22.16 renamed the commands but didn't update the doctor message. Single-line fix — find the string `link-extract && gbrain timeline-extract` in the doctor source and replace with `extract all`.

## Workaround (works today)

Run `gbrain extract all` directly. The data layer is fine; only the `% display` is broken. Confirmed via `get_stats` showing the link_count + timeline_entry_count rising correctly after each extract run.

## Repro for defect (4) — extract data-loss

```bash
gbrain extract all
# ...
# [extract.timeline_fs] 501/501 (100%)
#   batch error (27 timeline rows lost): there is no unique or exclusion constraint matching the ON CONFLICT specification
# [extract.timeline_fs] 501/501 (100%) done
# Timeline: created 0 entries from 501 pages
# Done: 0 links, 0 timeline entries from 501 pages
```

Pre/post stats observed on production substrate:
- `timeline_entry_count`: 1948 → 2056 (+108 actually landed)
- 27 explicitly reported as "lost" in stderr
- 366 entries from the 501-page scan are unaccounted for (neither landed nor explicitly errored — silent drop from the missing-batch chain)

## Hypothesis (defect 4)

The v0.22.16 extract pipeline issues a SQL `INSERT ... ON CONFLICT (column) DO NOTHING` (or `DO UPDATE`) against the `timeline_entries` table. The migration that landed v0.22.16's schema either:
- Removed the `UNIQUE` constraint that `ON CONFLICT (column)` referenced, OR
- Added a new column that the ON CONFLICT clause should reference but the query wasn't updated, OR
- Renamed the constraint and the query reference is stale

Suggested fix (defect 4):
1. Inspect the extract pipeline's INSERT query for `ON CONFLICT (...)`.
2. Inspect the current `timeline_entries` table DDL — confirm the unique/exclusion constraint exists with the exact column the ON CONFLICT references.
3. Either restore the missing constraint OR update the query to match the actual constraint.
4. Add a regression test that runs `extract all` on a 100-page corpus and asserts `Done: <N> timeline entries from <N> pages` matches expected count, with zero "batch error" lines in stderr.

## Severity

**HIGH — defect (4) is data-loss.** Brain is mostly healthy at the data level for entries that survive. But:
- `brain_score` calculation includes `link_density_score` and `timeline_coverage_score`, so `brain_score` reports artificially low (~80 instead of ~95) because of these zero-display bugs.
- Operators reading the doctor output get incorrect health signal + a stale CLI recommendation that fails on first use.
- This shows up daily in the SOAO gate output across the Nous AGaaS substrate (8 hosts, 4-target HEAD parity check, 8 active agent lanes).

## Affected versions

Confirmed: **v0.22.16** (current). Likely also affects v0.20.x / v0.21.x given the rename window.

## Suggested fix

1. **For (1) + (2):** find the `get_health` SQL/ORM query that computes `link_coverage` and `timeline_coverage`. Verify it reads from `links` table (or wherever post-migration link data lives) and divides correctly. Add a regression test asserting `get_health.link_coverage > 0` when `get_stats.link_count > 0`.

2. **For (3):** grep the gbrain source for the literal string `gbrain link-extract` in any error/warn message, replace with `gbrain extract links` (or `extract all` for the combined recommendation).

## Evidence captured

This issue is observed in the wild on the Nous AGaaS production substrate. Full diagnostic: *(internal Nous AGaaS finding doc — full diagnostic available on request)* (companion finding from session 100 lane-A). All MCP tool outputs reproducible against the same DB.

## How this matters to the Nous AGaaS retrieval-quality program

The *(internal: AP-61 supersession-metadata spec)* spec proposes adding a `superseded_pages` counter to `get_health` once the supersession-metadata frontmatter contract ships. That spec depends on gbrain's `get_health` surface being trustworthy. As long as `link_coverage` and `timeline_coverage` lie about being 0%, any new metric we add will be similarly suspect.

Fixing this also helps any agent reading `get_health` to make routing decisions trust the output.


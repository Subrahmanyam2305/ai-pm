---
title: >-
  put: silent type: concept regression on round-trip when frontmatter omits
  explicit type: field
type: issue
slug: issue-1035
createdAt: '2026-05-15T17:23:17Z'
number: 1035
state: open
labels: []
author: dcarolan1
assignees: []
comments: 0
created_at: '2026-05-15T17:23:17Z'
url: 'https://github.com/garrytan/gbrain/issues/1035'
---
# put: silent type: concept regression on round-trip when frontmatter omits explicit type: field

**State**: open | **Labels**: none
**Author**: dcarolan1 | **Comments**: 0

Affected version 
gbrain 0.33.1.1 — HEAD cb8d6d8 
Steps to reproduce 
# 1. Existing page with a non-canonical type (e.g., "master-plan" or "team-charter")
gbrain get bag/some-master-plan
# → returns: {type: "master-plan", compiled_truth: "...", frontmatter: {date, status, ...}}
# Note: the canonical "type" field is on the page record, NOT inside frontmatter.
 # 2. Round-trip: read the body, edit, write back without adding type to frontmatter
gbrain get bag/some-master-plan | jq -r '.compiled_truth' > /tmp/body.md
# (modify /tmp/body.md in any way)
# (assemble a markdown file with frontmatter from the original get, no type field)
gbrain put bag/some-master-plan < /tmp/edited.md
 # 3. Re-fetch and inspect the type
gbrain get bag/some-master-plan | jq -r '.type'
# → "concept" ← regression: "master-plan" was silently overwritten

Expected behavior 
When gbrain put <slug> receives frontmatter that does NOT include an explicit type: field, the existing canonical type on the page record should
be preserved. The frontmatter-side type: field is an override, not a requirement; absence means “leave existing type alone.” 
Actual behavior 
The existing type is silently overwritten with "concept". The gbrain put response includes a facts_backstop block that hints at the new
classification: 
{
"slug": "bag/some-master-plan",
"status": "created_or_updated",
"chunks": 33,
"auto_links": {...},
"facts_backstop": {
"skipped": "kind:concept" ← page was just reclassified
}
}
 But there’s no warning, no diff against the prior type, and no obvious signal in the success message. The next gbrain query type:master-plan
filter returns 0 results where it previously returned 1. 
Workaround 
Always include explicit type: in frontmatter when round-tripping: 
```yaml 
type: master-plan # ← MUST include explicitly, even when re-putting an existing page date: 2026-05-14 status: ratified 
… rest of frontmatter 
  For automated workflows, fetch the existing type via `get_page` first and inject it into the put-time frontmatter. We added this guard during today's canon sweep (Day 20 afternoon, 2026-05-15) after catching the regression on `bag/master-plan-v6-2026-05-14` and `bag/team-charter`.
 ## Reproducibility evidence (caught + reverted today)
 During a multi-page canonical sweep, two pages were patched with the same Python script that preserved frontmatter from `get_page` JSON output. Both regressed:
 | Page | Original type | After 1st put (no type:) | After 2nd put (with type:) |
|---|---|---|---|
| `bag/master-plan-v6-2026-05-14` | `master-plan` | `concept` | `master-plan` (restored) |
| `bag/team-charter` | `team-charter` | `concept` | `team-charter` (restored) |
The `pages_by_type` count from `get_stats` confirmed:
- Before sweep: `master-plan: 1, team-charter: 1, concept: 5`
- After 1st pass (no `type:` in frontmatter): `concept: 7`, `master-plan` and `team-charter` missing entirely
- After 2nd pass (`type:` explicit in frontmatter): `master-plan: 1, team-charter: 1, concept: 5` (restored)
 Diff between the broken and fixed put files is just a single YAML key prepended:
  — +type: master-plan date: 2026-05-14T00:00:00.000Z status: ratified 
… 
 ## Severity / impact
 **HIGH — silent data loss in disguise.**
 - Any workflow that round-trips pages programmatically is affected: canonical sweeps, bulk edits, MCP-driven content management,- The data loss is *invisible at put-time* — operators see a successful response and have no reason to suspect type was- Downstream impact: `query type:X` filters silently return 0 results; pages disappear from typed dashboards; `pages_by_type`- Most insidious: the regression only manifests for *non-canonical* types. Pages with gbrain-recognized types (`audit`, ## Suggested fix
 In `gbrain put`, when incoming frontmatter does not contain a `type:` key:
- **Read** the existing page record's `type`
- **If present**, preserve it
- **If page is new** (first put for this slug), apply the existing classification heuristic (which currently defaults to Equivalent SQL pseudocode:
  UPDATE pages SET …, type = COALESCE(:incoming_type_from_frontmatter, type, :classifier_default) WHERE slug = :slug; ``` 
(vs. the current behavior, which appears to treat omitted-frontmatter as “set to classifier default” rather than “leave existing alone”.) 
sync from external repos
changed
stats lie about the corpus shape
`decision`, `reference`, `email`, `note`, etc.) survive — so the bug is invisible until you happen to round-trip a `master-plan`, `team-charter`, `operating-principles`, or any other type a brain has minted for its own taxonomy. This makes it likely to ship to production undetected.
`concept`)
Adjacent observation 
The classifier default appears to be concept. This is a reasonable fallback for genuinely-novel pages but a poor default for round-trip puts. A second
guard worth considering: if the put body is a near-identical match to the previous version (e.g., content_hash differs by less than N%), assume edit-not
classify and preserve type unconditionally

---
title: >-
  Backlinks step over-fires onto person timelines (5,241-line noise observed
  2026-04-30)
type: issue
slug: issue-559
createdAt: '2026-05-01T16:20:57Z'
number: 559
state: open
labels: []
author: notjbg
assignees: []
comments: 0
created_at: '2026-05-01T16:20:57Z'
url: 'https://github.com/garrytan/gbrain/issues/559'
---
# Backlinks step over-fires onto person timelines (5,241-line noise observed 2026-04-30)

**State**: open | **Labels**: none
**Author**: notjbg | **Comments**: 0

## Summary

The `backlinks` step in the autopilot cycle (`gbrain dream` / `gbrain autopilot`) generates spurious `Referenced in [..]` lines on person-page `timeline` text fields when the source target isn't a meaningful relationship event. On 2026-04-30 a single autopilot cycle injected **~5,241 such lines across 415 person pages** in my brain.

## Repro / observed pattern

After a backlinks pass, person pages had timelines like:

```
- **2026-04-30** | Referenced in [Argo (2012)](../media/films/argo-2012.md)
- **2026-04-30** | Referenced in [Monster-in-Law (2005)](../media/films/monster-in-law-2005.md)
- **2026-04-30** | Referenced in [Casper (1995)](../media/films/casper-1995.md)
- **2026-04-30** | Referenced in [Photos — 2013-10-15 (Tuesday)](../daily/photos/2013/2013-10-15.md)
- **2026-04-30** | Referenced in [Beverly Hills](../places/beverly-hills.md)
... (hundreds more)
```

The mention is real (the person appears as an attendee/photo subject/etc on those daily/photo/place/film pages), but the entry is graph crosstalk, not a personal-timeline event.

## Worst observed cases (single cycle)

| Person page | Lines added |
|---|---:|
| people/jonah-berg-ganzarain | 1,295 |
| people/philip-blok | 415 |
| people/sasha-hagenlock | 376 |
| people/mirentxu-ganzarain | 182 |
| people/david-berg | 128 |
| people/joel-rao | 120 |

Sasha alone got 376 lines, mostly the form `Referenced in [<film name>](../media/films/<slug>.md)` for every film logged in `sources/letterboxd/...` — the photos/films aggregator generated person-page backlinks for every appearance.

## Root cause hypothesis

The `backlinks` step appears to enumerate every page that mentions a person (or photographs them, or shares a place tag) and emits a `Referenced in [<title>](<path>)` line on the person's `pages.timeline` field. This is right for genuine narrative cross-references (e.g. \"Referenced in [Relationship Matrix Draft]\") but wrong for:

- `../media/films/*` — sharing a Letterboxd watch with someone isn't a timeline event for them
- `../media/*` — same logic
- `../pets/*` — having a pet doesn't belong on the human's timeline
- `../daily/photos/*` — appearing in a photo isn't a timeline event
- `../places/*` — being photographed in a place isn't a timeline event
- `../sources/*` — raw source aggregation pages (participants.md etc.)
- `../people/*` — cross-person backlinks rarely belong on a person's narrative timeline
- `../agent/*`, `../wiki/*`, `../reactions/*` — meta/aggregator pages

Real signal lines have non-empty trailing context (e.g. `... — Jonah reacts to brain's analysis of their relationship engagement levels`). Lines that are bare `Referenced in [Title](path)` with no trailing narrative are essentially always noise.

## Proposed fix

Two complementary changes in the backlinks step:

1. **Path prefix filter**: skip backlink generation when the target path matches a known noise prefix (the list above). Make it configurable.

2. **Trailing-context required for media/photos**: only emit `Referenced in` lines when there's a non-trivial trailing context (e.g. ≥20 chars after `—`). For mentions inside photo/film/place pages, prefer to surface the relationship via the dedicated section (\"Films watched together\", \"Photos appearances\") that's already aggregated separately.

## Workaround / cleanup (in case anyone else hits this)

I cleaned my own brain with this regex on `pages.timeline`:

```python
RE_AUTOBACKLINK_LINE = re.compile(r'''
    ^\s*-\s+
    \*\*(\d{4}-\d{2}-\d{2})\*\*
    \s+\|\s+
    Referenced\ in\ \[[^\]]+\]
    \(([^)]+)\)
    (?:\s+[—-]\s+(.*))?
    \s*$
''', re.VERBOSE)
```

Lines matching the regex with empty/missing trailing context AND a path prefix in the noise list above were removed, with snapshots saved to `page_versions`. Cleaned 5,237 of 5,245 lines (99.85%) across 415 people pages without false positives.

## Environment

- gbrain version: 1.3.1 (Bun-installed)
- Run date: 2026-04-30
- Brain size: ~41.5K pages, ~107K chunks
- Affected pages: 415 person pages

Happy to share the cleanup script + the regex-based backlink filter if useful.

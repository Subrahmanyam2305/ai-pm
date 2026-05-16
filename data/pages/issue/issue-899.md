---
title: Incremental extract fails to extract timeline and links for new pages
type: issue
slug: issue-899
createdAt: '2026-05-12T04:01:31Z'
number: 899
state: open
labels:
  - bug
author: groobyming
assignees: []
comments: 1
created_at: '2026-05-12T04:01:31Z'
url: 'https://github.com/garrytan/gbrain/issues/899'
---
# Incremental extract fails to extract timeline and links for new pages

**State**: open | **Labels**: bug
**Author**: groobyming | **Comments**: 1

---

**What happened?**

When executing `gbrain dream --dir <path>` with new pages in the git repository, the sync phase correctly imports the new pages, but the extract phase fails to extract timeline and links from newly added pages.

```
After gbrain dream --dir /path/to/wiki:
- Pages: 6 (includes new wangwu page)
- Links: 12 (same as before, no new links extracted)
- Timeline: 20 (same as before, no timeline for wangwu)

But the new wangwu.md file contains:
- 4 links to other pages
- 6 timeline entries

After running manually: gbrain extract timeline --source db
- Timeline: 26 (+6 newly extracted)
```

**What did you expect?**

The dream cycle should automatically extract timeline entries and links from newly synchronized pages during the extract phase. After `gbrain dream`, the new page `people/wangwu` should have its timeline and links available immediately without needing manual extract commands.

**Steps to reproduce**
1. Have an existing GBrain source with pages (e.g., 5 pages with timeline and links)
2. Add a new markdown file to the git repository with proper timeline format (`**YYYY-MM-DD** | event`) and links to existing pages
3. Commit and push to remote
4. Run `gbrain dream --dir /path/to/wiki --pull`
5. Observe that new page is imported (Pages: 6) but timeline remains unchanged (Timeline: 20) and new links are not extracted
6. Run `gbrain extract timeline --source db` manually to see timeline entries are actually extracted


**Environment**
- gbrain version: gbrain 0.31.3
- OS: linux 
- Bun version: 1.3.13
- Database:  PGLite

**`gbrain doctor --json` output**
```json
{
    "schema_version": 2,
    "status": "warnings",
    "health_score": 85,
    "checks": [
        {
            "name": "resolver_health",
            "status": "warn",
            "message": "Could not find skills directory"
        },
        {
            "name": "connection",
            "status": "ok",
            "message": "Connected, 6 pages"
        },
        {
            "name": "pgvector",
            "status": "warn",
            "message": "Could not check pgvector extension"
        },
        {
            "name": "rls",
            "status": "ok",
            "message": "Skipped (PGLite — no PostgREST exposure, RLS not applicable)"
        },
        {
            "name": "schema_version",
            "status": "ok",
            "message": "Version 46 (latest: 46)"
        },
        {
            "name": "rls_event_trigger",
            "status": "ok",
            "message": "Skipped (PGLite — no event trigger support)"
        },
        {
            "name": "embeddings",
            "status": "ok",
            "message": "100% coverage, 0 missing"
        },
        {
            "name": "embedding_provider",
            "status": "ok",
            "message": "Skipped (no provider credentials). Model: litellm:BAAI/bge-m3."
        },
        {
            "name": "graph_coverage",
            "status": "ok",
            "message": "Entity link coverage 75%, timeline 100%"
        },
        {
            "name": "brain_score",
            "status": "ok",
            "message": "Brain score 98/100 (embed 35/35, links 25/25, timeline 15/15, orphans 13/15, dead-links 10/10)"
        },
        {
            "name": "integrity",
            "status": "ok",
            "message": "Sampled 6 pages; no bare-tweet phrases or external links."
        },
        {
            "name": "jsonb_integrity",
            "status": "warn",
            "message": "Could not check JSONB integrity"
        },
        {
            "name": "markdown_body_completeness",
            "status": "ok",
            "message": "Skipped (raw_data unavailable)"
        },
        {
            "name": "frontmatter_integrity",
            "status": "ok",
            "message": "No registered sources to scan"
        },
        {
            "name": "eval_capture",
            "status": "ok",
            "message": "No capture failures in the last 24h"
        },
        {
            "name": "effective_date_health",
            "status": "ok",
            "message": "Sample of last 1000 pages clean (no fallback-with-parseable-fm-date, no future-dated, no pre-1990)"
        },
        {
            "name": "salience_health",
            "status": "ok",
            "message": "Skipped (no pages have emotional_weight > 0; either fresh install or recompute hasn't run yet)"
        },
        {
            "name": "queue_health",
            "status": "ok",
            "message": "Skipped (PGLite — no multi-process worker surface)"
        },
        {
            "name": "facts_health",
            "status": "ok",
            "message": "facts_health(default): 0 active, 0 today, 0 this week, 0 consolidated, top entities —"
        },
        {
            "name": "image_assets",
            "status": "ok",
            "message": "No image assets indexed yet"
        },
        {
            "name": "ocr_health",
            "status": "ok",
            "message": "OCR not in use (or no images ingested with OCR opt-in)"
        }
    ]
}
```


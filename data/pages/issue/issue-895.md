---
title: Ranking results inverted - most relevant content gets lowest score
type: issue
slug: issue-895
createdAt: '2026-05-12T01:37:13Z'
number: 895
state: open
labels:
  - bug
author: groobyming
assignees: []
comments: 1
created_at: '2026-05-12T01:37:13Z'
url: 'https://github.com/garrytan/gbrain/issues/895'
---
# Ranking results inverted - most relevant content gets lowest score

**State**: open | **Labels**: bug
**Author**: groobyming | **Comments**: 1

**What happened?**

When executing `gbrain query "Who is Zhang San"`, the ranking results are inverted:
- The least relevant result (concepts/memory-augmented-retrieval) appears at the top with score 1.0698
- The most relevant result (people/zhangsan) appears at the bottom with score 0.4922

```
$ gbrain query "Who is Zhang San"
[1.0698] concepts/memory-augmented-retrieval -- Memory Spa Method (stale)   ← Irrelevant
[1.0011] companies/goldfish-memory-tech -- Goldfish Memory Tech... (stale)
[0.9281] meetings/may-2026-meetup -- The symposium was held... (stale)
[0.5018] people/lisi -- Li Si, nicknamed "The Spender."... (stale)
[0.4922] people/zhangsan -- Zhang San, famously known as... (stale)   ← Most Relevant
```

**What did you expect?**

The most relevant result (people/zhangsan) should appear at the top with the highest score. The expected order should be:
1. people/zhangsan (highest score, most relevant)
2. people/lisi
3. companies/goldfish-memory-tech
4. meetings/may-2026-meetup
5. concepts/memory-augmented-retrieval (lowest score, least relevant)

**Steps to reproduce**
1. Import markdown files into GBrain brain (e.g., pages with people/zhangsan, people/lisi, companies/goldfish-memory-tech, concepts/memory-augmented-retrieval, meetings/may-2026-meetup)
2. Extract links: `gbrain extract links --source db`
3. Extract timeline: `gbrain extract timeline --source db`
4. Embed all: `gbrain embed --all`
5. Run query: `gbrain query "Who is Zhang San"`
6. Observe that people/zhangsan (the most relevant) is ranked last with lowest score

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
            "message": "Connected, 5 pages"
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
            "message": "Entity link coverage 100%, timeline 100%"
        },
        {
            "name": "brain_score",
            "status": "ok",
            "message": "Brain score 100/100"
        },
        {
            "name": "integrity",
            "status": "ok",
            "message": "Sampled 5 pages; no bare-tweet phrases or external links."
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





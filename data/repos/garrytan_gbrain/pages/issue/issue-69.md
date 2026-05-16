---
title: '[Medium] Unbounded file_list Query for Slug Filter'
type: issue
slug: issue-69
createdAt: '2026-04-12T17:07:33Z'
number: 69
state: closed
labels: []
author: garagon
assignees: []
comments: 0
created_at: '2026-04-12T17:07:33Z'
closed_at: '2026-04-13T17:49:16Z'
url: 'https://github.com/garrytan/gbrain/issues/69'
---
# [Medium] Unbounded file_list Query for Slug Filter

**State**: closed | **Labels**: none
**Author**: garagon | **Comments**: 0

## Summary

The `file_list` operation has asymmetric query handling. When no slug filter is
provided, the query includes `LIMIT 100`. When filtering by slug, there is no
LIMIT clause:

```typescript
// operations.ts:541-544
if (slug) {
  return sql`SELECT ... FROM files WHERE page_slug = ${slug} ORDER BY filename`;
  // ^^^ NO LIMIT
}
return sql`SELECT ... FROM files ORDER BY page_slug, filename LIMIT 100`;
// ^^^ HAS LIMIT
```

An attacker with MCP access could upload thousands of files to a single page_slug
(via repeated `file_upload` calls), then call `file_list` with that slug to force
unbounded result materialization.

## Location

```
src/core/operations.ts:542
```

## Impact

- Memory exhaustion on the database client
- Database connection held for extended period
- Same DoS class as M001 (searchKeyword without LIMIT)

## Reproduction

See `src/core/operations.ts:542`.

## Metadata

| | |
|---|---|
| Severity | Medium |
| Category | Uncontrolled Resource Consumption |
| Confidence | High |
| Finding ID | R3-F003 |

---

Reported as part of a security review of this repository. Happy to coordinate timing on disclosure or clarify any detail.


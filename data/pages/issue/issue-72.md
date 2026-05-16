---
title: '[Medium] Storage Path Injection via .supabase Marker Prefix'
type: issue
slug: issue-72
createdAt: '2026-04-12T17:07:37Z'
number: 72
state: closed
labels: []
author: garagon
assignees: []
comments: 0
created_at: '2026-04-12T17:07:37Z'
closed_at: '2026-04-13T17:49:16Z'
url: 'https://github.com/garrytan/gbrain/issues/72'
---
# [Medium] Storage Path Injection via .supabase Marker Prefix

**State**: closed | **Labels**: none
**Author**: garagon | **Comments**: 0

## Summary

When resolving files via the `.supabase` marker fallback, the storage path is
constructed by concatenating an unvalidated `marker.prefix` with the filename:

```typescript
// file-resolver.ts:84-85
const marker = parseMarker(markerPath);
const storagePath = marker.prefix + filePath.split('/').pop();
```

The `marker.prefix` is read from a local `.supabase` YAML file (created by
`gbrain files mirror`). This file exists in the brain repository and could be
committed with a malicious prefix by a contributor.

## Location

```
src/core/file-resolver.ts:85
```

## Impact

- Storage path traversal via untrusted marker file
- Could access files outside the intended storage prefix
- Depends on storage backend path validation (S3 rejects `..`, Supabase may not)

## Reproduction

See `src/core/file-resolver.ts:85`.

## Metadata

| | |
|---|---|
| Severity | Medium |
| Category | Path Traversal |
| Confidence | High |
| Finding ID | R3-F006 |

---

Reported as part of a security review of this repository. Happy to coordinate timing on disclosure or clarify any detail.


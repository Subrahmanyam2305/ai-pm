---
title: '[High] Path Traversal in LocalStorage Backend'
type: issue
slug: issue-68
createdAt: '2026-04-12T17:07:32Z'
number: 68
state: closed
labels: []
author: garagon
assignees: []
comments: 0
created_at: '2026-04-12T17:07:32Z'
closed_at: '2026-04-13T17:49:15Z'
url: 'https://github.com/garrytan/gbrain/issues/68'
---
# [High] Path Traversal in LocalStorage Backend

**State**: closed | **Labels**: none
**Author**: garagon | **Comments**: 0

## Summary

The `LocalStorage` backend uses `path.join(this.basePath, path)` to construct
file paths for all operations (upload, download, delete, exists, list, getUrl).
`path.join` normalizes `..` sequences, allowing traversal outside `basePath`.

```typescript
// local.ts:14-17
async upload(path: string, data: Buffer, _mime?: string): Promise<void> {
  const full = join(this.basePath, path);      // NO validation
  mkdirSync(dirname(full), { recursive: true}); // Creates directories outside basePath
  writeFileSync(full, data);                    // Writes anywhere on filesystem
}
```

The `path` parameter originates from user-controlled `pageSlug` in multiple
entry points:

- **CLI**: `gbrain files upload <file> --page <slug>` (files.ts:134)
- **MCP**: `file_upload` operation with `page_slug` param (operations.ts:569)
- **Mirror**: `gbrain files mirror <dir>` using `relative()` paths (files.ts:411)

## Location

```
src/core/storage/local.ts:14-17
```

## Impact

- Arbitrary file write outside the storage directory
- Arbitrary file read/delete via `download()` and `delete()` methods
- Directory creation anywhere via `mkdirSync(dirname(full), { recursive: true })`
- Affects development and testing setups (local storage is the default for PGLite)

## Reproduction

See `src/core/storage/local.ts:14-17`.

## Metadata

| | |
|---|---|
| Severity | High |
| Category | Path Traversal |
| Confidence | High |
| Finding ID | R3-F002 |

---

Reported as part of a security review of this repository. Happy to coordinate timing on disclosure or clarify any detail.


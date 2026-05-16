---
title: '[Medium] Symlink Following in files.ts collectFiles Walker'
type: issue
tags:
  - issue
---
# [Medium] Symlink Following in files.ts collectFiles Walker

**State**: closed | **Labels**: none
**Author**: garagon | **Comments**: 1

## Summary

The `collectFiles` function (used by mirror, redirect, sync, clean, status)
uses `statSync()` which follows symlinks:

```typescript
// files.ts:619
const stat = statSync(full);  // follows symlinks

if (stat.isDirectory()) {
  walk(full);
} else if (!entry.endsWith('.md')) {
  files.push(full);
}
```

This is the same vulnerability class as R1-L002 (symlink following in import
walker at `import.ts:227`) but in a different code path with broader impact:
files collected here are uploaded to remote storage via `mirrorFiles()`.

## Location

```
src/commands/files.ts:619
```

## Impact

- Sensitive files from outside the brain directory uploaded to remote storage
- Combined with path traversal (R3-F002), files could be written to arbitrary
  storage locations
- Affects mirror, redirect, sync, clean, and status commands

## Reproduction

See `src/commands/files.ts:619`.

## Metadata

| | |
|---|---|
| Severity | Medium |
| Category | Improper Link Resolution Before File Access |
| Confidence | High |
| Finding ID | R3-F005 |

---

Reported as part of a security review of this repository. Happy to coordinate timing on disclosure or clarify any detail.


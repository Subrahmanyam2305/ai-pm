---
title: '[Bug] PGlite path issue in bundled CLI: ENOENT ''//root/pglite.data'''
type: issue
slug: issue-66
createdAt: '2026-04-12T09:41:41Z'
number: 66
state: open
labels: []
author: Mirko214
assignees: []
comments: 0
created_at: '2026-04-12T09:41:41Z'
url: 'https://github.com/garrytan/gbrain/issues/66'
---
# [Bug] PGlite path issue in bundled CLI: ENOENT '//root/pglite.data'

**State**: open | **Labels**: none
**Author**: Mirko214 | **Comments**: 0

## Description

When running `gbrain init --pglite` or any other command that interacts with the database, the bundled CLI fails with:

```
ENOENT: no such file or directory, open '//root/pglite.data'
```

## Steps to Reproduce

1. Clone the repository
2. Run `bun install`
3. Build the CLI with `bun run build`
4. Run `./bin/gbrain init --pglite`

## Expected Behavior

The CLI should initialize a local PGLite database at `~/.gbrain/brain.pglite` (or the path specified in config).

## Actual Behavior

The CLI fails with:
```
Setting up local brain with PGLite (no server needed)...
ENOENT: no such file or directory, open '//root/pglite.data'
```

## Root Cause Analysis

After investigating, I found:

1. The `init.ts` file correctly sets the database path:
   ```typescript
   const dbPath = opts.customPath || join(homedir(), '.gbrain', 'brain.pglite');
   ```

2. However, the PGlite library in the bundled binary uses a hardcoded internal path `//root/pglite.data` (Bun's virtual filesystem path).

3. This appears to be a `bun build --compile` issue where the PGlite library's virtual filesystem path isn't being resolved correctly.

## Workaround

Using the unbundled version (`bun run src/cli.ts`) also fails, but with a different error:
```
relation "pages" does not exist
```
This suggests the database schema wasn't initialized due to the path issue.

## Environment

- GBrain version: 0.9.0
- Bun version: 1.3.11
- OS: macOS (ARM64)
- Node.js: N/A (using Bun)

## Additional Notes

The underlying PGlite library works correctly when used directly in scripts (not through the CLI). For example:

```typescript
import { PGlite } from '@electric-sql/pglite';

const db = new PGlite('./brain.pglite');
await db.exec('CREATE TABLE IF NOT EXISTS pages (id SERIAL PRIMARY KEY, content TEXT);');
// Works fine
```

This confirms the issue is specifically with the bundled CLI, not the PGlite library itself.

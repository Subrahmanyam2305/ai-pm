---
title: 'Bug: Bun single-file executable () breaks PGLite data directory resolution'
type: issue
slug: issue-250
createdAt: '2026-04-20T13:24:50Z'
number: 250
state: open
labels: []
author: lrawnsley
assignees: []
comments: 0
created_at: '2026-04-20T13:24:50Z'
url: 'https://github.com/garrytan/gbrain/issues/250'
---
# Bug: Bun single-file executable () breaks PGLite data directory resolution

**State**: open | **Labels**: none
**Author**: lrawnsley | **Comments**: 0

## Description

When GBrain is compiled to a Bun single-file executable using `bun build --compile`, the resulting binary cannot resolve PGLite data directory paths correctly. PGLite tries to access paths under the `$bunfs://` virtual filesystem, which does not exist on disk, causing the database to fail to open.

## Steps to Reproduce

1. Build GBrain as a single-file executable: `bun build --compile src/cli.ts --outdir bin`
2. Run the compiled binary: `./bin/gbrain stats`
3. Observe error — PGLite cannot open or create its data directory

## Expected Behavior

The compiled binary should resolve filesystem paths the same way as `bun run src/cli.ts`.

## Actual Behavior

Bun's single-file executable format mounts the bundled files under `$bunfs://` (a virtual filesystem). When PGLite (WASM-based embedded Postgres) tries to resolve its data directory, it encounters `$bunfs://`-prefixed paths that don't correspond to real filesystem paths, causing initialization to fail.

## Error Output

```
Error: Cannot access $bunfs://... paths from outside the Bun runtime
```

Or similar path resolution failures from within the PGLite WASM module.

## Root Cause

Bun's `--compile` flag creates a self-extracting binary that mounts bundled assets under `$bunfs://`. PGLite's WASM module doesn't understand this virtual filesystem — it expects real OS-level filesystem paths. This is a known limitation of Bun's single-file executable format with WASM modules.

## Workaround

Run GBrain via `bun run src/cli.ts` instead of the compiled binary:

```bash
PATH="$HOME/.bun/bin:$PATH" bun run src/cli.ts <command>
```

Or create a shell wrapper script:

```bash
#!/bin/bash
cd ~/.gbrain && PATH="$HOME/.bun/bin:$PATH" bun run src/cli.ts "$@"
```

## Suggested Fix

1. Document this limitation in the README/build instructions
2. Consider detecting `$bunfs` in the path resolution code and providing a clear error message
3. Alternatively, use `process.execPath` or `import.meta.dir` to resolve the data directory relative to the executable's real location on disk, bypassing `$bunfs` entirely

## Environment

- Bun version: 1.x
- GBrain branch: `zero-openai-stack`
- Engine: PGLite (WASM)
- OS: macOS (Linux likely affected too)

---
title: 'fix: embed schema.sql at build time, remove fs dependency from initSchema'
type: commit
slug: commit-cae6b0c
createdAt: '2026-04-10T17:39:01Z'
sha: cae6b0c97a7379ff37da19b61ccfb7061890b4da
short_sha: cae6b0c
author: garrytan
date: '2026-04-10T17:39:01Z'
message: >-
  fix: embed schema.sql at build time, remove fs dependency from initSchema


  initSchema() previously read schema.sql from disk at runtime via readFileSync,

  which broke in compiled Bun binaries and Deno Edge Functions. Now uses a

  generated schema-embedded.ts constant (run `bun run build:schema` to
  regenerate).


  - Removes fs and path imports from postgres-engine.ts and db.ts

  - Adds scripts/build-schema.sh for one-source-of-truth generation

  - Adds build:schema npm script


  Fixes Issue #22 Bug #6.


  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/cae6b0c97a7379ff37da19b61ccfb7061890b4da
---
# fix: embed schema.sql at build time, remove fs dependency from initSchema

**Author**: Garry Tan
**Date**: 2026-04-10T17:39:01Z
**SHA**: cae6b0c97a7379ff37da19b61ccfb7061890b4da


initSchema() previously read schema.sql from disk at runtime via readFileSync,
which broke in compiled Bun binaries and Deno Edge Functions. Now uses a
generated schema-embedded.ts constant (run `bun run build:schema` to regenerate).

- Removes fs and path imports from postgres-engine.ts and db.ts
- Adds scripts/build-schema.sh for one-source-of-truth generation
- Adds build:schema npm script

Fixes Issue #22 Bug #6.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

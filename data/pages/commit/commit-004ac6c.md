---
title: >-
  fix: statement_timeout scoped to search, upload-raw writes pointer, publish
  inlines marked.js
type: commit
slug: commit-004ac6c
createdAt: '2026-04-12T23:23:55Z'
sha: 004ac6c66f4142e5fd8078277fe1ccb7b885520b
short_sha: 004ac6c
author: garrytan
date: '2026-04-12T23:23:55Z'
message: >-
  fix: statement_timeout scoped to search, upload-raw writes pointer, publish
  inlines marked.js


  1. statement_timeout: 8s moved from global connection config to
     searchKeyword/searchVector only. Prevents DoS on search without
     killing embed --all or bulk imports that need longer than 8s.

  2. upload-raw now writes the .redirect.yaml pointer file to disk
     (was creating the pointer object but never calling writeFileSync).

  3. publish inlines marked.js from node_modules instead of loading
     from cdn.jsdelivr.net. Generated HTML is now truly self-contained
     with no external dependencies.

  4. v0.9.1 migration doc updated with slug authority breaking change
     warning for brains that use frontmatter slug: overrides.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/004ac6c66f4142e5fd8078277fe1ccb7b885520b
---
# fix: statement_timeout scoped to search, upload-raw writes pointer, publish inlines marked.js

**Author**: Garry Tan
**Date**: 2026-04-12T23:23:55Z
**SHA**: 004ac6c66f4142e5fd8078277fe1ccb7b885520b


1. statement_timeout: 8s moved from global connection config to
   searchKeyword/searchVector only. Prevents DoS on search without
   killing embed --all or bulk imports that need longer than 8s.

2. upload-raw now writes the .redirect.yaml pointer file to disk
   (was creating the pointer object but never calling writeFileSync).

3. publish inlines marked.js from node_modules instead of loading
   from cdn.jsdelivr.net. Generated HTML is now truly self-contained
   with no external dependencies.

4. v0.9.1 migration doc updated with slug authority breaking change
   warning for brains that use frontmatter slug: overrides.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

---
title: 'fix: 5 more bug fixes from Issue #22'
type: commit
slug: commit-612f0f8
createdAt: '2026-04-10T17:44:05Z'
sha: 612f0f839639288d583112291a5c09e00182841c
short_sha: 612f0f8
author: garrytan
date: '2026-04-10T17:44:05Z'
message: >-
  fix: 5 more bug fixes from Issue #22


  - fix(file_upload): call storage.upload() in all 3 paths (operation, CLI
  upload, CLI sync) with rollback semantics (#22 Bug #9)

  - fix(import): use atomic index counter for parallel queue instead of
  array.shift() race, preserve checkpoint on errors (#22 Bug #3)

  - fix(s3): replace unsigned fetch with @aws-sdk/client-s3 for proper SigV4
  auth, supports R2/MinIO via forcePathStyle (#22 Bug #10)

  - fix(redirect): verify remote file exists before deleting local copy, skip
  files not found in storage (#22 Bug #5)

  - deps: add @aws-sdk/client-s3


  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/612f0f839639288d583112291a5c09e00182841c
---
# fix: 5 more bug fixes from Issue #22

**Author**: Garry Tan
**Date**: 2026-04-10T17:44:05Z
**SHA**: 612f0f839639288d583112291a5c09e00182841c


- fix(file_upload): call storage.upload() in all 3 paths (operation, CLI upload, CLI sync) with rollback semantics (#22 Bug #9)
- fix(import): use atomic index counter for parallel queue instead of array.shift() race, preserve checkpoint on errors (#22 Bug #3)
- fix(s3): replace unsigned fetch with @aws-sdk/client-s3 for proper SigV4 auth, supports R2/MinIO via forcePathStyle (#22 Bug #10)
- fix(redirect): verify remote file exists before deleting local copy, skip files not found in storage (#22 Bug #5)
- deps: add @aws-sdk/client-s3

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

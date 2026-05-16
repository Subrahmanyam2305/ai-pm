---
title: 'feat: smart file upload with TUS resumable and .redirect.yaml pointers'
type: commit
slug: commit-c2a14c9
createdAt: '2026-04-12T03:44:08Z'
sha: c2a14c9a443f3acc00f47db25c7d9e2fd2146c65
short_sha: c2a14c9
author: garrytan
date: '2026-04-12T03:44:08Z'
message: >-
  feat: smart file upload with TUS resumable and .redirect.yaml pointers


  - Supabase Storage auto-selects upload method by file size:
    < 100 MB standard POST, >= 100 MB TUS resumable (6 MB chunks + retry)
  - Signed URL generation for private bucket access (1-hour expiry)

  - New `upload-raw` command with size routing: small text stays in git,
    large/media files go to cloud with .redirect.yaml pointer
  - New `signed-url` command for generating access links

  - File resolver supports both .redirect.yaml (v0.9+) and .redirect (legacy)

  - Redirect format upgraded: 10 fields with full metadata

  - All migration commands (mirror, redirect, restore, clean) handle both
  formats
url: >-
  https://github.com/garrytan/gbrain/commit/c2a14c9a443f3acc00f47db25c7d9e2fd2146c65
---
# feat: smart file upload with TUS resumable and .redirect.yaml pointers

**Author**: Garry Tan
**Date**: 2026-04-12T03:44:08Z
**SHA**: c2a14c9a443f3acc00f47db25c7d9e2fd2146c65


- Supabase Storage auto-selects upload method by file size:
  < 100 MB standard POST, >= 100 MB TUS resumable (6 MB chunks + retry)
- Signed URL generation for private bucket access (1-hour expiry)
- New `upload-raw` command with size routing: small text stays in git,
  large/media files go to cloud with .redirect.yaml pointer
- New `signed-url` command for generating access links
- File resolver supports both .redirect.yaml (v0.9+) and .redirect (legacy)
- Redirect format upgraded: 10 fields with full metadata
- All migration commands (mirror, redirect, restore, clean) handle both formats

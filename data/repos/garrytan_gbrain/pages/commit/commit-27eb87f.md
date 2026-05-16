---
title: 'feat: slugify file paths with spaces and special characters (v0.5.1) (#29)'
type: commit
slug: commit-27eb87f
createdAt: '2026-04-10T18:42:32Z'
sha: 27eb87f1f43d2a3eefa41f2ab404237b4f615938
short_sha: 27eb87f
author: garrytan
date: '2026-04-10T18:42:32Z'
message: |-
  feat: slugify file paths with spaces and special characters (v0.5.1) (#29)

  * feat: slugify file paths with spaces and special characters

  Apple Notes files (e.g., "2017-05-03 ohmygreen.md") now get clean,
  URL-safe slugs instead of raw filenames with spaces. Spaces become
  hyphens, special chars are stripped, accented chars normalize to ASCII.

  Both import (inferSlug) and sync (pathToSlug) pipelines now use the
  same slugifyPath() function, eliminating the case-preservation mismatch.

  * feat: one-time migration to slugify existing page slugs

  Extends Migration interface with optional TypeScript handler for
  application-level data transformations. Adds version 2 migration that
  renames all existing slugs to their slugified form, including link
  rewriting. Collision handling via try/catch + warning.

  * test: slugify unit tests, E2E tests, and updated expectations

  22 new unit tests for slugifySegment and slugifyPath covering spaces,
  special chars, unicode, dots, empty segments, and all 4 bug report
  examples. Updated pathToSlug tests for new lowercase behavior. Updated
  E2E tests for slugified Apple Notes slugs. Added 2 new E2E tests for
  space-named file import and sync.

  * chore: bump version and changelog (v0.5.1)

  Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>

  * docs: fix changelog example to show directory with spaces

  ---------

  Co-authored-by: Claude Opus 4.6 <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/27eb87f1f43d2a3eefa41f2ab404237b4f615938
---
# feat: slugify file paths with spaces and special characters (v0.5.1) (#29)

**Author**: Garry Tan
**Date**: 2026-04-10T18:42:32Z
**SHA**: 27eb87f1f43d2a3eefa41f2ab404237b4f615938


* feat: slugify file paths with spaces and special characters

Apple Notes files (e.g., "2017-05-03 ohmygreen.md") now get clean,
URL-safe slugs instead of raw filenames with spaces. Spaces become
hyphens, special chars are stripped, accented chars normalize to ASCII.

Both import (inferSlug) and sync (pathToSlug) pipelines now use the
same slugifyPath() function, eliminating the case-preservation mismatch.

* feat: one-time migration to slugify existing page slugs

Extends Migration interface with optional TypeScript handler for
application-level data transformations. Adds version 2 migration that
renames all existing slugs to their slugified form, including link
rewriting. Collision handling via try/catch + warning.

* test: slugify unit tests, E2E tests, and updated expectations

22 new unit tests for slugifySegment and slugifyPath covering spaces,
special chars, unicode, dots, empty segments, and all 4 bug report
examples. Updated pathToSlug tests for new lowercase behavior. Updated
E2E tests for slugified Apple Notes slugs. Added 2 new E2E tests for
space-named file import and sync.

* chore: bump version and changelog (v0.5.1)

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>

* docs: fix changelog example to show directory with spaces

---------

Co-authored-by: Claude Opus 4.6 <noreply@anthropic.com>

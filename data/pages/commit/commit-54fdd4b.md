---
title: 'fix: CLI routing bugs found during DX review'
type: commit
slug: commit-54fdd4b
createdAt: '2026-04-12T07:32:03Z'
sha: 54fdd4ba81df524f7c3a2913e0c7d87d5e17f12b
short_sha: 54fdd4b
author: garrytan
date: '2026-04-12T07:32:03Z'
message: |-
  fix: CLI routing bugs found during DX review

  - Fixed subArgs reference error in handleCliOnly (used wrong variable name)
  - Renamed gbrain backlinks check/fix to gbrain check-backlinks to avoid
    conflict with existing backlinks operation (per-page incoming links)
  - Added TOOLS section to --help output showing publish, check-backlinks,
    lint, report
  - Added upload-raw and signed-url to FILES section in --help
  - Updated all docs/migration references to use check-backlinks
url: >-
  https://github.com/garrytan/gbrain/commit/54fdd4ba81df524f7c3a2913e0c7d87d5e17f12b
---
# fix: CLI routing bugs found during DX review

**Author**: Garry Tan
**Date**: 2026-04-12T07:32:03Z
**SHA**: 54fdd4ba81df524f7c3a2913e0c7d87d5e17f12b


- Fixed subArgs reference error in handleCliOnly (used wrong variable name)
- Renamed gbrain backlinks check/fix to gbrain check-backlinks to avoid
  conflict with existing backlinks operation (per-page incoming links)
- Added TOOLS section to --help output showing publish, check-backlinks,
  lint, report
- Added upload-raw and signed-url to FILES section in --help
- Updated all docs/migration references to use check-backlinks

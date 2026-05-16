---
title: 'fix: security hardening from adversarial review'
type: commit
slug: commit-87bb2a5
createdAt: '2026-04-12T07:35:05Z'
sha: 87bb2a59eb1ce3074a67126bd982d7abf58316f3
short_sha: 87bb2a5
author: garrytan
date: '2026-04-12T07:35:05Z'
message: |-
  fix: security hardening from adversarial review

  - XSS: sanitize marked.parse() output (strip script/iframe/on* attrs)
  - Path traversal: validate report --type against [a-z0-9-] pattern
  - TUS: HEAD request before retry to get server's actual offset (TUS spec)
  - Pointer: upload-raw now includes pointer content in JSON output
  - Symlinks: use lstatSync in all walkers to prevent directory escape
url: >-
  https://github.com/garrytan/gbrain/commit/87bb2a59eb1ce3074a67126bd982d7abf58316f3
---
# fix: security hardening from adversarial review

**Author**: Garry Tan
**Date**: 2026-04-12T07:35:05Z
**SHA**: 87bb2a59eb1ce3074a67126bd982d7abf58316f3


- XSS: sanitize marked.parse() output (strip script/iframe/on* attrs)
- Path traversal: validate report --type against [a-z0-9-] pattern
- TUS: HEAD request before retry to get server's actual offset (TUS spec)
- Pointer: upload-raw now includes pointer content in JSON output
- Symlinks: use lstatSync in all walkers to prevent directory escape

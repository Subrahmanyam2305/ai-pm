---
title: 'fix: infinite recursion in config.ts exported getConfigDir/getConfigPath'
type: commit
slug: commit-237086d
createdAt: '2026-04-10T22:51:12Z'
sha: 237086d54649704b47e94a7a2cf18ab4a959b308
short_sha: 237086d
author: garrytan
date: '2026-04-10T22:51:12Z'
message: |-
  fix: infinite recursion in config.ts exported getConfigDir/getConfigPath

  The replace_all refactor created recursive functions: the exported
  getConfigDir() called the private getConfigDir() which called itself.
  Renamed exports to configDir()/configPath() to avoid shadowing.

  Also adds scripts/smoke-test-mcp.ts — verified all 8 MCP tool calls
  work against a real Postgres database.

  Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/237086d54649704b47e94a7a2cf18ab4a959b308
---
# fix: infinite recursion in config.ts exported getConfigDir/getConfigPath

**Author**: Garry Tan
**Date**: 2026-04-10T22:51:12Z
**SHA**: 237086d54649704b47e94a7a2cf18ab4a959b308


The replace_all refactor created recursive functions: the exported
getConfigDir() called the private getConfigDir() which called itself.
Renamed exports to configDir()/configPath() to avoid shadowing.

Also adds scripts/smoke-test-mcp.ts — verified all 8 MCP tool calls
work against a real Postgres database.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

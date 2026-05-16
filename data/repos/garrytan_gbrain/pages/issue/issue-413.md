---
title: 'MCP serve: stdin=/dev/null causes lock contention after gateway restart'
type: issue
slug: issue-413
createdAt: '2026-04-25T09:50:07Z'
number: 413
state: closed
labels: []
author: Hansen1018
assignees: []
comments: 2
created_at: '2026-04-25T09:50:07Z'
closed_at: '2026-05-10T05:58:20Z'
url: 'https://github.com/garrytan/gbrain/issues/413'
---
# MCP serve: stdin=/dev/null causes lock contention after gateway restart

**State**: closed | **Labels**: none
**Author**: Hansen1018 | **Comments**: 2

## Problem

When OpenClaw gateway restarts, it spawns a new `gbrain serve` MCP server process via the MCP config. However, the stdin of the new process is connected to /dev/null instead of a proper stdio pipe. This causes:

1. The serve process becomes unresponsive (stdin is /dev/null)
2. It still holds the PGLite database lock
3. Subsequent CLI commands (sync, etc.) timeout waiting for the lock

## Reproduction

1. Start gateway with gbrain MCP server configured
2. Restart gateway (SIGUSR1 or restart command)
3. Observe multiple `gbrain serve` processes - the older one(s) have stdin=/dev/null
4. gbrain sync fails with "Timed out waiting for PGLite lock"

## Root Cause

The MCP server spawn mechanism in OpenClaw does not properly handle stdio for long-running server processes. When gateway restarts, it starts a new serve process but the old one does not get cleaned up properly and stdin gets redirected to /dev/null.

## Workaround

A singleton wrapper script can detect and kill stale processes.

## Environment

- gbrain: latest from git
- Platform: Linux (Docker container)
- Database: PGLite at ~/.gbrain/brain.pglite
- OpenClaw: v2026.4.23


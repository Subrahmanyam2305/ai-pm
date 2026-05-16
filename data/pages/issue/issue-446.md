---
title: 'Feature request: `gbrain serve` idle timeout (auto-exit after inactivity)'
type: issue
slug: issue-446
createdAt: '2026-04-26T10:40:12Z'
number: 446
state: closed
labels: []
author: qixk
assignees: []
comments: 0
created_at: '2026-04-26T10:40:12Z'
closed_at: '2026-05-10T05:58:20Z'
url: 'https://github.com/garrytan/gbrain/issues/446'
---
# Feature request: `gbrain serve` idle timeout (auto-exit after inactivity)

**State**: closed | **Labels**: none
**Author**: qixk | **Comments**: 0

Hi Garry,

I'm running gbrain 0.16.4 as an MCP server inside OpenClaw with multiple agents. Love the tool — the PGLite + vector search combo is exactly what I need.

**Problem I'm hitting:**

When `gbrain serve` is spawned as a stdio MCP server, each agent session forks a new `gbrain serve` process. The issue is that these processes never exit on their own — even after the parent session ends or the gateway restarts. Over the course of a day, I ended up with **41 zombie `gbrain serve` processes** all competing for the same PGLite database, which caused connection timeouts (30s) for new sessions.

**What I'd love to see:**

An idle timeout option for `gbrain serve`, similar to how Ollama handles model unloading with `OLLAMA_KEEP_ALIVE`:

```bash
# Exit automatically after 5 minutes of no MCP requests
gbrain serve --idle-timeout 300

# Or via config
gbrain config set serve.idleTimeout 300
```

The idea is simple:
1. `gbrain serve` starts → begins accepting MCP requests via stdio
2. After each request completes → reset an idle timer
3. If no requests come in for N seconds → gracefully exit (release PGLite locks, free memory)
4. The MCP host (OpenClaw/Claude Desktop/etc.) will fork a fresh instance when needed

This follows the same pattern as Ollama's resource management — the caller uses it, and when it's done, the resource gets released. If the caller forgets to clean up, the service cleans up after itself.

**Current workaround:**

I wrote a cron job that kills `gbrain serve` processes older than 30 minutes. Works but it's a band-aid.

**Environment:**
- gbrain 0.16.4, PGLite engine
- OpenClaw 2026.4.22, 14 agents, each can trigger MCP
- macOS, Apple M1 Max, 32GB RAM

Thanks for building gbrain — it's become core infrastructure for my AI team. Happy to test if you ship a beta with this feature.

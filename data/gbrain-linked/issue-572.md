---
title: '# Feature Request: Provider Support for Ollama (Local LLMs) and xAI/Grok API'
type: issue
tags:
  - issue
---
# # Feature Request: Provider Support for Ollama (Local LLMs) and xAI/Grok API

**State**: open | **Labels**: none
**Author**: myersware | **Comments**: 0

# Feature Request: Provider Support for Ollama (Local LLMs) and xAI/Grok API

## Summary
Add first-class support for **Ollama** (local LLMs like llama3.1:8b, qwen3.5-27b) and **xAI/Grok API** (grok-4, grok-4-1-fast) in gbrain's model routing and expansion pipelines.

Gbrain shines as a local-first brain (PGLite/pgvector), but it's bottlenecked by upstream agent providers (e.g., OpenClaw's defaults). Ollama unlocks offline/low-latency ops on existing hardware (e.g

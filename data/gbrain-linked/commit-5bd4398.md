---
title: 'fix: deno.json import map for Edge Function deployment'
type: commit
tags:
  - commit
---
# fix: deno.json import map for Edge Function deployment

**Author**: root
**Date**: 2026-04-11T03:25:51Z
**SHA**: 5bd4398da425279bdf747726551d9e32a84ded10


Map all externalized bare imports (anthropic, aws-sdk, gray-matter, child_process)
and MCP SDK subpath imports to explicit npm:/node: specifiers for Deno compatibility.

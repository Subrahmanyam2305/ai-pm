---
title: 'feat: upstream the existing GBrain Codex Desktop plugin package'
type: issue
slug: issue-931
createdAt: '2026-05-12T19:59:40Z'
number: 931
state: open
labels: []
author: 100yenadmin
assignees: []
comments: 0
created_at: '2026-05-12T19:59:40Z'
url: 'https://github.com/garrytan/gbrain/issues/931'
---
# feat: upstream the existing GBrain Codex Desktop plugin package

**State**: open | **Labels**: none
**Author**: 100yenadmin | **Comments**: 0

## TL;DR

There is already a working downstream reference implementation of this package in Eva Brain at `plugins/gbrain-codex`. The upstream task is not to invent a Codex Desktop adapter from scratch; it is to upstream/adapt that thin package so stock GBrain can be installed into Codex Desktop with one repeatable repo-owned path instead of hand-editing MCP JSON.

```mermaid
flowchart LR
  Codex["Codex Desktop"] --> Plugin["gbrain-codex plugin package"]
  Plugin --> Launcher["launch-gbrain-serve.mjs"]
  Launcher --> CLI["local gbrain serve"]
  CLI --> Core["canonical GBrain MCP tools + database"]
```

## Why This Matters

Codex Desktop users should not need to manually wire MCP config to use a local GBrain. A repo-owned plugin package gives maintainers and agents a stable install target:

- Codex gets the same MCP tools every other stdio host gets.
- The launcher handles GUI PATH issues and local checkout binaries.
- The plugin can ship a rehearsal smoke proving Codex can start local `gbrain serve`.
- The package stays a wrapper around GBrain core, not a forked runtime.

## Existing Reference Implementation

Downstream reference package:

```text
plugins/gbrain-codex/
├── .codex-plugin/plugin.json
├── .mcp.json
├── README.md
├── package.json
├── assets/gbrain-codex.svg
└── scripts/
    ├── launch-gbrain-serve.mjs
    └── rehearsal.mjs
```

The current Eva implementation also has a repo installer script that links this package plus the current skill tree into Codex Desktop. For upstream, the first PR should keep the package thin and GBrain-branded.

## Acceptance Criteria

- Codex plugin launches local `gbrain serve` over stdio MCP.
- No second GBrain runtime is embedded in the plugin.
- No host-specific auth claims are made by the package.
- Rehearsal script can create a temp `GBRAIN_HOME`, initialize PGLite, connect to MCP, and list/exercise tools.
- README explains install, restart, troubleshooting, and safety boundary.
- Metadata is upstream-branded as GBrain, not Eva Brain.

## Agent Implementation Notes

Start by adapting the existing Eva package, not by generating a new architecture. Replace downstream branding/repo URLs with upstream GBrain equivalents. Keep this packaging-only; provider auth/OAuth and host-native extraction belong in separate adapter/auth issues.

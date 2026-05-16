---
title: 'docs: define host-native adapter/plugin package contract'
type: issue
slug: issue-643
createdAt: '2026-05-05T10:39:25Z'
number: 643
state: open
labels: []
author: 100yenadmin
assignees: []
comments: 0
created_at: '2026-05-05T10:39:25Z'
url: 'https://github.com/garrytan/gbrain/issues/643'
---
# docs: define host-native adapter/plugin package contract

**State**: open | **Labels**: none
**Author**: 100yenadmin | **Comments**: 0

## TL;DR

GBrain needs a documented host-adapter boundary so integrations for OpenClaw, Codex Desktop, Claude Code, Hermes, and future runtimes can be powerful without making GBrain core host-specific. Core should own database/search/sync/MCP/provider primitives; host adapters should own native plugin manifests, host auth/profile routing, HTTP routes, rate limits, and UI/runtime behavior.

```mermaid
flowchart LR
  Core["GBrain core\nDB, search, sync, MCP, schemas"] --> Contract["Stable contracts\nCLI, MCP, normalized JSON"]
  Contract --> Adapter["Host adapter package"]
  Adapter --> OC["OpenClaw tools/routes"]
  Adapter --> Codex["Codex Desktop plugin"]
  Adapter --> Claude["Claude Code / MCP helper"]
  Adapter --> Hermes["Hermes runtime module"]
  OC --> Auth["host-owned auth, UI, queues, rate limits"]
  Codex --> Auth
  Claude --> Auth
  Hermes --> Auth
```

## Why This Matters

GBrain is becoming useful across multiple agent hosts. Each host has a different extension model:

- MCP stdio config
- native plugin manifests
- HTTP plugin routes
- host-managed OAuth/profile auth
- GUI install paths
- local runtime throttling and queue limits

Without a boundary, every host feature risks becoming a special case in core. With a boundary, upstream can accept stable contracts while host packages move quickly outside the database/search engine.

## Human Example

A user who is already logged into an agent host should not have to understand every GBrain internals path just to install search/query tools. The host adapter can expose native commands like `gbrain_search` or `/plugins/gbrain/extract`, while core GBrain only sees validated inputs and normalized outputs.

## Engineering Boundary

Core GBrain should own:

- pages/chunks/files/facts/takes schema
- sync/import/search/query behavior
- MCP tool server
- provider gateway primitives
- normalized media/evidence contracts

Host adapters should own:

- native host plugin manifests
- host-specific install/update commands
- tool registration shape
- HTTP route names
- host auth/profile/OAuth lookup
- extraction queue/rate limits
- host UI/runtime health checks

## Acceptance Criteria

- Add a guide that defines host adapters and their responsibilities.
- Preserve the existing GBrain plugin/subagent contract; do not conflate it with host-native plugins.
- Include examples for OpenClaw/Codex/Claude Code/Hermes-style hosts without making any one host mandatory.
- Document minimum tool contracts: status/search/query.
- Document optional extraction route shape and safety requirements.
- Document auth boundary: adapters may use host-owned auth but must not leak OAuth tokens/API keys into tool payloads or logs.

## Agent Implementation Notes

This should be docs-only:

- add `docs/guides/host-adapters.md`
- add a pointer from `docs/guides/plugin-authors.md`
- do not add runtime code or package files in this PR
- keep examples generic and host-agnostic, with OpenClaw as one example, not a dependency


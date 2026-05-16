---
title: >-
  feat: provider auth resolver seam for OpenClaw/Codex OAuth and future auth
  sources
type: issue
slug: issue-543
createdAt: '2026-04-30T19:18:26Z'
number: 543
state: closed
labels: []
author: 100yenadmin
assignees: []
comments: 1
created_at: '2026-04-30T19:18:26Z'
closed_at: '2026-05-10T03:35:50Z'
url: 'https://github.com/garrytan/gbrain/issues/543'
---
# feat: provider auth resolver seam for OpenClaw/Codex OAuth and future auth sources

**State**: closed | **Labels**: none
**Author**: 100yenadmin | **Comments**: 1

## Summary

Add a durable provider-auth resolver seam so GBrain can support env/API keys, config files, OpenClaw auth profiles, and future auth providers without hard-coding credential lookup in provider request code.

## Motivation

Provider support is expanding beyond simple API-key env vars. OpenClaw deployments may provide OAuth-backed Codex/OpenAI credentials; other integrations may have their own credential sources. Direct env reads in provider gateways make this hard to extend and hard to report accurately in doctor/status.

## Proposed scope

- Introduce a small auth resolver interface used by provider gateway code.
- Preserve env/API-key behavior as the default resolver.
- Add an OpenClaw Codex/OpenAI profile resolver behind explicit config.
- Improve provider readiness reporting so users can see which credential source is selected without exposing secrets.
- Add tests for resolver precedence and redaction.

## Acceptance criteria

- Provider request code no longer performs all credential lookup inline.
- Env/API-key behavior remains backward compatible.
- OpenClaw profile auth can be enabled explicitly.
- Doctor/status/readiness reports credential source class, never raw token/key contents.
- Tests cover env fallback, missing profile, profile selected, and redaction.

## Relationship

This is the durable path. A smaller quick adapter can be shipped first if needed for support KB/customer VM rollout.


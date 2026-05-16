---
title: 'feat: quick OpenClaw Codex OAuth auth adapter for providers'
type: issue
slug: issue-542
createdAt: '2026-04-30T19:18:23Z'
number: 542
state: closed
labels: []
author: 100yenadmin
assignees: []
comments: 1
created_at: '2026-04-30T19:18:23Z'
closed_at: '2026-05-10T03:35:51Z'
url: 'https://github.com/garrytan/gbrain/issues/542'
---
# feat: quick OpenClaw Codex OAuth auth adapter for providers

**State**: closed | **Labels**: none
**Author**: 100yenadmin | **Comments**: 1

## Summary

GBrain provider config currently works well for direct API keys/env files, but OpenClaw deployments often already have a Codex/OpenAI OAuth auth profile available through OpenClaw runtime state. A quick integration path should allow GBrain to consume that local auth state for OpenAI/Codex-backed embedding or model calls without requiring users to duplicate API keys.

## Motivation

In OpenClaw support KB rollout testing, the installed GBrain source and skillpack can run locally, but provider auth is still env-oriented. For customer VMs, OpenClaw may already have Codex OAuth configured and refreshed.

## Proposed scope: quick adapter

- Add a small OpenClaw/Codex auth lookup path for local OpenClaw auth profile/state files.
- Keep it opt-in and local-only.
- Do not redesign the provider system in this issue.
- Prefer clear readiness/error messages when no usable profile exists.

## Acceptance criteria

- GBrain can resolve an OpenAI/Codex credential from an OpenClaw auth profile when explicitly configured.
- Existing env/API-key provider behavior remains unchanged.
- No secrets are printed in logs/status.
- Basic smoke command documents whether provider auth came from env or OpenClaw profile.

## Notes

This is the quick path. A durable provider-auth resolver seam should be tracked separately.


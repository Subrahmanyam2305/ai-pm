---
title: >-
  Feature request: support overlay skill roots to avoid local-edit conflicts in
  OpenClaw workspaces
type: issue
slug: issue-386
createdAt: '2026-04-24T05:41:48Z'
number: 386
state: open
labels: []
author: ygc3817922006-sketch
assignees: []
comments: 0
created_at: '2026-04-24T05:41:48Z'
url: 'https://github.com/garrytan/gbrain/issues/386'
---
# Feature request: support overlay skill roots to avoid local-edit conflicts in OpenClaw workspaces

**State**: open | **Labels**: none
**Author**: ygc3817922006-sketch | **Comments**: 0

## Problem

`gbrain skillpack install --all` currently copies bundled skills into the OpenClaw workspace (`$OPENCLAW_WORKSPACE/skills`). This works, but it creates a long-term sync problem:

- bundled skills live in the gbrain extension/package
- installed copies live in the user's workspace
- any local fix/customization makes future installs report `skipped (local edits)`
- users must manually decide whether to keep local edits or overwrite from the bundle after updates

For active OpenClaw workspaces, this can become noisy after every gbrain update.

## Proposal

Add an optional overlay skill-root mode.

Instead of requiring bundled skills to be copied into the workspace, allow gbrain/OpenClaw tooling to resolve skills from multiple ordered roots, for example:

1. `$OPENCLAW_WORKSPACE/skills` — user-owned overrides, highest priority
2. gbrain bundled skills — read-only by default
3. other extension-provided skill roots

Resolution rule:

- first matching skill slug wins
- workspace skills override bundled skills
- collisions are reported explicitly
- users can still fork/copy a bundled skill into the workspace when they want to customize it

## Possible CLI shape

Keep the existing copy mode for compatibility:

```bash
gbrain skillpack install --all
```

Add one of:

```bash
gbrain skillpack install --all --mode overlay
```

or:

```bash
gbrain skillpack register --overlay
```

## Tooling changes

`check-resolvable` and `routing-eval` could accept multiple roots:

```bash
gbrain check-resolvable --skill-root workspace/skills --skill-root extensions/gbrain/skills
gbrain routing-eval --skill-root workspace/skills --skill-root extensions/gbrain/skills
```

or read them from workspace config.

## Benefits

- gbrain updates no longer create local-edit conflicts for bundled skills
- user custom skills remain user-owned
- official bundled skills remain updateable
- current copy/install workflow stays supported
- this generalizes to other OpenClaw plugins shipping skills

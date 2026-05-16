---
title: >-
  Canonical git-clone + bun link install reports stale version and upgrade
  cannot detect the install method
type: issue
slug: issue-368
createdAt: '2026-04-23T17:20:37Z'
number: 368
state: closed
labels: []
author: alexputici
assignees: []
comments: 1
created_at: '2026-04-23T17:20:37Z'
closed_at: '2026-05-10T03:46:36Z'
url: 'https://github.com/garrytan/gbrain/issues/368'
---
# Canonical git-clone + bun link install reports stale version and upgrade cannot detect the install method

**State**: closed | **Labels**: none
**Author**: alexputici | **Comments**: 1

## Summary

The canonical standalone install path in the README / install guide is:

```bash
git clone https://github.com/garrytan/gbrain.git && cd gbrain
bun install && bun link
```

In that install shape, two things appear to be off:

1. `gbrain --version` can disagree with the checked-out source when version metadata drifts between `package.json`, `VERSION`, changelog, and migrations.
2. `gbrain upgrade` does not seem to recognize this source-installed / bun-linked setup as an install method it can upgrade.

## Reproduction shape

1. Install via the documented `git clone + bun install + bun link` path.
2. Advance the checkout to a newer repo state.
3. Run:

```bash
gbrain --version
gbrain apply-migrations --list
gbrain check-update --json
gbrain upgrade
```

## Expected

For the canonical source-installed path:

- version reporting should be internally consistent across `gbrain --version`, migration visibility, and update-check surfaces
- `gbrain upgrade` should either detect source installs explicitly and handle them, or print a first-class source-install upgrade path

## Actual

At least in a bun-linked source install, version surfaces can disagree, and `gbrain upgrade` can fall back to `Detected install method: unknown` / `Could not detect installation method`.

That leaves the documented standalone install path in a weird state: it is the recommended install path, but not a first-class upgrade target.

## Small docs nit noticed while tracing this

`skills/migrations/v0.18.0.md` currently starts with the heading:

```md
# v0.17.0 Migration: Multi-source brains
```

The file path and body are clearly for v0.18.0, so the heading looks like a typo.


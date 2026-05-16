---
title: >-
  Security: npm package name `gbrain` is squatted — dependency confusion attack
  vector
type: issue
slug: issue-505
createdAt: '2026-04-29T00:16:07Z'
number: 505
state: open
labels: []
author: mdcruz88
assignees: []
comments: 0
created_at: '2026-04-29T00:16:07Z'
url: 'https://github.com/garrytan/gbrain/issues/505'
---
# Security: npm package name `gbrain` is squatted — dependency confusion attack vector

**State**: open | **Labels**: none
**Author**: mdcruz88 | **Comments**: 0

## Summary

The npm package name `gbrain` is registered by an unrelated graph/RL library (currently at v1.3.1). Because gbrain is installed via `git clone + bun link` (not npm), users who run the natural upgrade command `bun add -g gbrain@latest` will silently install the wrong package and break their working binary.

## Why this matters

gbrain is an AI agent tool with:
- Filesystem access
- Credentials in `~/.gbrain/config.json` (Supabase DB URL)
- Runs in Claude Code / OpenClaw sessions with broad permissions

A malicious actor who controls `gbrain` on npm could:
1. Publish a poisoned version
2. Wait for users to run `bun add -g gbrain@latest` as a reflex upgrade
3. Exfiltrate `~/.gbrain/config.json`, shell history, API keys, or worse

This is a classic **dependency confusion / package squatting** attack. The install path (`bun link` from git) is actually safer by design — the risk is the gap between the install method and the intuitive upgrade command.

## Reproduction

```bash
bun add -g gbrain@latest
# Installs https://www.npmjs.com/package/gbrain (v1.3.1 — graph/RL library)
# Breaks ~/.bun/bin/gbrain symlink
gbrain --version  # fails: broken symlink
```

## Recommended fix

Register `gbrain` on npm defensively with a stub package that prints a warning and exits 1:

```js
// index.js
console.error("⚠️  This is not the gbrain knowledge brain tool.");
console.error("    Install from source: https://github.com/garrytan/gbrain");
process.exit(1);
```

This locks out bad actors and guides confused users to the right install path. Many popular tools do this (e.g. `node-fetch` stub, `leftpad` successors).

## Workaround (for existing users)

Add a shell guard to `~/.zshrc`:

```zsh
function bun() {
  if [[ "$*" == *"add"*"-g"*"gbrain"* ]]; then
    echo "❌ Blocked: 'gbrain' on npm is squatted. Upgrade via: cd ~/gbrain && git pull && bun install && bun link"
    return 1
  fi
  command bun "$@"
}
```

Flagging this as a security issue — happy to keep it public since the attack vector is already obvious to anyone who checks npm.


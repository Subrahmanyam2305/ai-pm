---
title: 'bun install fails: postinstall script unparseable by Bun''s built-in shell'
type: issue
slug: issue-526
createdAt: '2026-04-30T08:33:10Z'
number: 526
state: open
labels: []
author: lllcccwww
assignees: []
comments: 0
created_at: '2026-04-30T08:33:10Z'
url: 'https://github.com/garrytan/gbrain/issues/526'
---
# bun install fails: postinstall script unparseable by Bun's built-in shell

**State**: open | **Labels**: none
**Author**: lllcccwww | **Comments**: 0

  ## Summary

  Following the README's recommended install path (`git clone && bun install && bun link`), `bun install` fails inside the cloned repo because Bun's built-in mini-shell cannot
  parse the `postinstall` script's redirect syntax. The script never gets a chance to execute its intended logic, and `bun install` exits with code 1.

  This is a *different* Bun pitfall from the one already documented in the README (which warns about global installs blocking the postinstall hook). Here, the hook *does* fire —
  it just fails at parse time.

  ## Environment

  - OS: Windows 11
  - Bun: 1.3.12 (700fc117)
  - Install path: `git clone` + `bun install` (the README-recommended path)

  ## Reproduction

  ```sh
  git clone https://github.com/garrytan/gbrain.git
  cd gbrain
  bun install
  ```

  ## Actual output

  ```
  $ command -v gbrain >/dev/null 2>&1 && gbrain apply-migrations --yes --non-interactive || echo '[gbrain] postinstall skipped. ...' 1>&2
  error: Failed to run script D:\...\gbrain\[eval] due to error expected a command or assignment but got: "Redirect"
  error: postinstall script from "gbrain" exited with 1
  ```

  ## Root cause

  Bun does not invoke the system shell for `package.json` scripts; it uses its own POSIX-ish mini-shell written in Zig. That parser does not currently accept the combination used
  in the postinstall:

  ```sh
  command -v gbrain >/dev/null 2>&1 && gbrain apply-migrations --yes --non-interactive \
    || echo '[gbrain] postinstall skipped...' 1>&2
  ```

  Specifically, the chained redirects (`>/dev/null 2>&1` ... `1>&2`) combined with `&&` / `||` trip the parser. The exact same line runs fine under bash / zsh / Git Bash.

  ## Suggested fix

  Move the postinstall logic into a small Node script and invoke it without shell features:

  ```json
  "scripts": {
    "postinstall": "node scripts/postinstall.mjs"
  }
  ```

  Inside `scripts/postinstall.mjs`, use `child_process.spawnSync` to:

  1. Check whether `gbrain` is on PATH.
  2. If yes, run `gbrain apply-migrations --yes --non-interactive`.
  3. If no, print the existing skip message to stderr.

  This avoids the entire shell-compatibility surface and works identically under bun / npm / pnpm / yarn on every platform.

  ## Workaround for users hitting this today

  ```sh
  bun install --ignore-scripts
  bun link
  gbrain apply-migrations --yes
  ```

  Happy to send a PR if useful.

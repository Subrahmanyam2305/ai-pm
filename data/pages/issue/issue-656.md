---
title: gbrain upgrade returns 'unknown' install method for bun-link installs
type: issue
slug: issue-656
createdAt: '2026-05-05T19:02:17Z'
number: 656
state: closed
labels: []
author: WilliamCourterWelch
assignees: []
comments: 0
created_at: '2026-05-05T19:02:17Z'
closed_at: '2026-05-07T03:58:21Z'
url: 'https://github.com/garrytan/gbrain/issues/656'
---
# gbrain upgrade returns 'unknown' install method for bun-link installs

**State**: closed | **Labels**: none
**Author**: WilliamCourterWelch | **Comments**: 0

After installing gbrain by cloning + `bun install` + `bun link`, `gbrain upgrade` fails:

```
$ gbrain upgrade
Detected install method: unknown
Could not detect installation method.
Try one of:
  bun update gbrain
  clawhub update gbrain
  Download from https://github.com/garrytan/gbrain/releases
```

The suggested `bun update gbrain` does not work because:

1. There's no `package.json` in the user's home directory (where `bun update` would look)
2. `bun add -g gbrain` resolves to an UNRELATED npm package called `gbrain@1.3.1` (NOT this repo), and SILENTLY OVERWRITES the binary at `~/.bun/bin/gbrain`. See related issue (filing separately).
3. The releases page (`github.com/garrytan/gbrain/releases`) currently has no published releases with downloadable binaries (verified via `gh release list --repo garrytan/gbrain`).

## Reproduction

```bash
git clone https://github.com/garrytan/gbrain ~/.local/share/gbrain
cd ~/.local/share/gbrain && bun install && bun link
gbrain upgrade
```

## Expected

`gbrain upgrade` detects the bun-link install pattern and runs:

```bash
cd <install-path> && git pull && bun install
```

OR prints clear actionable instructions for the bun-link case.

## Suggested detection logic

```js
const binPath = which("gbrain");
const realPath = realpath(binPath);
if (realPath.includes(".bun/bin")) {
  const linkedSourceDir = findBunLinkSourceDir("gbrain");
  if (linkedSourceDir) {
    // bun-link install detected
    return { method: "bun-link", path: linkedSourceDir };
  }
}
```


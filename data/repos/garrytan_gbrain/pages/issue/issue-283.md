---
title: 'bug: doctor resolver_health false positive when invoked outside gbrain repo'
type: issue
slug: issue-283
createdAt: '2026-04-20T21:39:56Z'
number: 283
state: closed
labels: []
author: alexputici
assignees: []
comments: 2
created_at: '2026-04-20T21:39:56Z'
closed_at: '2026-05-10T03:34:43Z'
url: 'https://github.com/garrytan/gbrain/issues/283'
---
# bug: doctor resolver_health false positive when invoked outside gbrain repo

**State**: closed | **Labels**: none
**Author**: alexputici | **Comments**: 2

## Summary

`gbrain doctor --json` reports `resolver_health: warn — "Could not find skills directory"` when the CLI is invoked from outside the GBrain repo root, even on a healthy source-linked install.

Observed on this install shape:
- source-linked checkout at `/data/gbrain`
- bun global link provides `gbrain` on PATH
- command run from `/data/.openclaw/workspace`

## Reproduction

From outside the repo root:

```bash
cd /data/.openclaw/workspace
gbrain doctor --json
```

Observed excerpt:

```json
{"name":"resolver_health","status":"warn","message":"Could not find skills directory"}
```

From the repo root:

```bash
cd /data/gbrain
gbrain doctor --json
```

Observed excerpt:

```json
{"name":"resolver_health","status":"warn","message":"9 issue(s): 0 error(s), 9 warning(s)"}
```

So the warning is not a real missing-skills condition. It is a path-resolution false positive.

## Trace

Current logic in `src/commands/doctor.ts`:
- `runDoctor()` calls `findRepoRoot()`
- `findRepoRoot()` walks upward from `process.cwd()` looking for `skills/RESOLVER.md`
- when cwd is outside `/data/gbrain`, it never reaches the installed package path, so it emits the false warning

Relevant lines from current source during verification:

```ts
const repoRoot = findRepoRoot();
...
checks.push({ name: 'resolver_health', status: 'warn', message: 'Could not find skills directory' });
```

and

```ts
function findRepoRoot(): string | null {
  let dir = process.cwd();
  for (let i = 0; i < 10; i++) {
    if (existsSync(join(dir, 'skills', 'RESOLVER.md'))) return dir;
    const parent = join(dir, '..');
    if (parent === dir) break;
    dir = parent;
  }
  return null;
}
```

## Why it matters

This creates permanent warning noise for healthy installs when operators run `gbrain doctor` from their agent workspace or another directory. That trains people to ignore a real warning channel.

## Note

I also found open PR #128 (`fix: doctor resolves skills/ from install path when run outside repo`) which appears to target the same root cause. This issue is just the concrete reproduction report from a live source-linked install, because the false warning is still present in v0.14.2 on this host.


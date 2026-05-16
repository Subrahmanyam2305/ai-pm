---
title: 'check-backlinks <check|fix> [dir] ignores the directory argument'
type: issue
slug: issue-485
createdAt: '2026-04-28T03:31:04Z'
number: 485
state: open
labels: []
author: notjbg
assignees: []
comments: 0
created_at: '2026-04-28T03:31:04Z'
url: 'https://github.com/garrytan/gbrain/issues/485'
---
# check-backlinks <check|fix> [dir] ignores the directory argument

**State**: open | **Labels**: none
**Author**: notjbg | **Comments**: 0

## Bug

`gbrain check-backlinks check [dir]` and `gbrain check-backlinks fix [dir]` both ignore the optional `[dir]` argument and walk the cwd (or parent of cwd) instead. When invoked from a directory whose siblings include unreadable folders (`~/Pictures/Photo Booth Library` on macOS), the walker dies with `EPERM`.

## Repro (gbrain 0.22.2 on macOS)

```console
$ pwd
/Users/me

$ gbrain check-backlinks check ~/brain
[backlinks.scan] start
[backlinks.scan] done
EPERM: operation not permitted, scandir 'Pictures/Photo Booth Library'
```

Same with the explicit dir arg:

```console
$ gbrain check-backlinks check /Users/me/brain
EPERM: operation not permitted, scandir 'Pictures/Photo Booth Library'
```

Workaround — `cd` into the brain dir first, omit the arg:

```console
$ cd ~/brain && gbrain check-backlinks check
[backlinks.scan] start
[backlinks.scan] done
No missing back-links found.
```

## Expected

The `[dir]` argument should override cwd. With the explicit arg, the walker should stay scoped to `<dir>` and never traverse siblings.

## Why this matters

- New users running `gbrain check-backlinks fix` from outside their brain dir get a confusing macOS-specific error and bail.
- Documentation/`--help` says `[dir]` is the brain dir to check, so the current behavior is surprising.

## Probable fix area

The CLI flag parser for `check-backlinks`. Pass the resolved `dir` into the file-walker rather than letting it default to `process.cwd()` or `path.resolve('.')`.

Happy to send a PR if you can point me at the right call site.

---
Reported via /cso security audit on a 31k-page brain. gbrain 0.22.2 on macOS 25.4.0 (Darwin), bun 1.3.13.

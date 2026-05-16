---
title: >-
  gbrain embed ignores openai_api_key from config.json; reads OPENAI_API_KEY env
  only
type: issue
slug: issue-365
createdAt: '2026-04-23T15:56:21Z'
number: 365
state: open
labels: []
author: osouthgate
assignees: []
comments: 0
created_at: '2026-04-23T15:56:21Z'
url: 'https://github.com/garrytan/gbrain/issues/365'
---
# gbrain embed ignores openai_api_key from config.json; reads OPENAI_API_KEY env only

**State**: open | **Labels**: none
**Author**: osouthgate | **Comments**: 0

## Summary

`gbrain embed` reads `OPENAI_API_KEY` from shell env only. It ignores the value stored via `gbrain config set openai_api_key`. This is surprising because the first-run install flow and in-CLI messages direct users to `gbrain config set openai_api_key <key>`, which appears to succeed and persists to `~/.gbrain/config.json` — but subsequent `gbrain embed` runs fail with an OpenAI auth error unless `OPENAI_API_KEY` is also exported in the shell environment.

## Repro

Tested on gbrain 0.16.4.

```bash
# 1. Configure via the documented path
gbrain config set openai_api_key sk-...
gbrain config get openai_api_key   # returns the key, looks fine

# 2. Ensure env is clean
unset OPENAI_API_KEY

# 3. Embed fails
gbrain embed --stale
# → OpenAI auth error / missing key

# 4. Works only with env export
export OPENAI_API_KEY="$(gbrain config get openai_api_key)"
gbrain embed --stale
# → succeeds
```

## Impact

First-run UX is misleading: the install messages say to use `gbrain config set openai_api_key`, and that command reports success, but embed silently diverges from every other subcommand that honours the config value. Users (and agent-driven installers) hit an auth error and have to discover the workaround themselves.

This is especially painful for cron jobs — every cron script that calls `gbrain embed` has to prefix with `OPENAI_API_KEY="\$(gbrain config get openai_api_key)"` as a workaround.

## Suggested fix

In the embed command's key-resolution path, fall back to `config.openai_api_key` if the env var is unset (mirroring whatever other commands that correctly honour the config already do).

## Workaround for anyone hitting this now

Prefix any shell invocation of `gbrain embed` with:

```bash
OPENAI_API_KEY="\$(gbrain config get openai_api_key)" gbrain embed --stale
```

Happy to send a PR if the fix lands in a well-defined place.

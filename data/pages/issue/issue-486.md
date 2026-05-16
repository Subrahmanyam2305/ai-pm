---
title: check-update --json returns no_releases with empty latest_version
type: issue
slug: issue-486
createdAt: '2026-04-28T03:31:11Z'
number: 486
state: open
labels: []
author: notjbg
assignees: []
comments: 0
created_at: '2026-04-28T03:31:11Z'
url: 'https://github.com/garrytan/gbrain/issues/486'
---
# check-update --json returns no_releases with empty latest_version

**State**: open | **Labels**: none
**Author**: notjbg | **Comments**: 0

## Bug

`gbrain check-update --json` returns a `no_releases` error with an empty `latest_version`, instead of either succeeding or failing with a clearer message.

## Repro (gbrain 0.22.2)

```console
$ gbrain check-update --json
{
  "current_version": "0.22.2",
  "current_source": "package-json",
  "latest_version": "",
  "update_available": false,
  "upgrade_command": "bun update gbrain",
  "release_url": "",
  "changelog_diff": "",
  "published_at": "",
  "error": "no_releases"
}
```

## Expected

Either:
- (a) Successfully fetch the latest published version (npm registry or GitHub releases) and report it
- (b) If the API source is unreachable, return a clearer error like `network_error` or `api_unavailable` so users can debug

## Notes

- Install source is `package-json` (i.e., installed via npm/bun, not git)
- The `release_url` and `changelog_diff` fields are empty too — suggests the lookup never returned a hit, not that it returned a hit with empty fields

## Probable cause

If the check is hitting GitHub releases on `garrytan/gbrain`, there don't appear to be tagged releases (or the lookup target is wrong). For npm-installed users, the npm registry would be a more reliable source.

---
Reported via /cso security audit. gbrain 0.22.2 on macOS, bun 1.3.13.

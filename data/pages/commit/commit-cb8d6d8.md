---
title: 'fix(sync): raise maxBuffer to 100 MiB to prevent silent ENOBUFS crash (#982)'
type: commit
slug: commit-cb8d6d8
createdAt: '2026-05-14T04:59:22Z'
sha: cb8d6d8724dfb44e7598950b53b2a36beabd0787
short_sha: cb8d6d8
author: garrytan-agents
date: '2026-05-14T04:59:22Z'
message: |-
  fix(sync): raise maxBuffer to 100 MiB to prevent silent ENOBUFS crash (#982)

  Node's default maxBuffer for execFileSync is 1 MiB. On repos with
  60-100K files, `git diff --name-status -M` output easily exceeds this,
  causing the sync process to die silently with no error in the log.

  Observed at /data/brain (99K files, 62K in git ls-files): sync
  consistently died during the rename-detection phase at ~15% through
  `buildSyncManifest()`. No stack trace, no error event — just a dead
  process. The fix survived 5+ full syncs on the same corpus.

  100 MiB is generous but bounded. A 100K-file diff with long paths
  tops out around 10-20 MiB in practice.

  Co-authored-by: garrytan-agents <garrytan-agents@users.noreply.github.com>
url: >-
  https://github.com/garrytan/gbrain/commit/cb8d6d8724dfb44e7598950b53b2a36beabd0787
---
# fix(sync): raise maxBuffer to 100 MiB to prevent silent ENOBUFS crash (#982)

**Author**: garrytan-agents
**Date**: 2026-05-14T04:59:22Z
**SHA**: cb8d6d8724dfb44e7598950b53b2a36beabd0787


Node's default maxBuffer for execFileSync is 1 MiB. On repos with
60-100K files, `git diff --name-status -M` output easily exceeds this,
causing the sync process to die silently with no error in the log.

Observed at /data/brain (99K files, 62K in git ls-files): sync
consistently died during the rename-detection phase at ~15% through
`buildSyncManifest()`. No stack trace, no error event — just a dead
process. The fix survived 5+ full syncs on the same corpus.

100 MiB is generous but bounded. A 100K-file diff with long paths
tops out around 10-20 MiB in practice.

Co-authored-by: garrytan-agents <garrytan-agents@users.noreply.github.com>

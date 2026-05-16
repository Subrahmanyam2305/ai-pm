---
title: >-
  Please enable Private Vulnerability Reporting (SECURITY.md references it but
  the endpoint 404s)
type: issue
slug: issue-1041
createdAt: '2026-05-15T19:04:36Z'
number: 1041
state: open
labels: []
author: CataDef
assignees: []
comments: 0
created_at: '2026-05-15T19:04:36Z'
url: 'https://github.com/garrytan/gbrain/issues/1041'
---
# Please enable Private Vulnerability Reporting (SECURITY.md references it but the endpoint 404s)

**State**: open | **Labels**: none
**Author**: CataDef | **Comments**: 0

Hi Garry,

`SECURITY.md` instructs reporters to file at https://github.com/garrytan/gbrain/security/advisories/new but that URL currently returns 404 — Private Vulnerability Reporting isn't enabled on the repo settings yet.

I have a finding to share that I don't want to post publicly (it doubles as an attacker playbook until patched). Could you enable PVR? It's one toggle:

`Settings → Code security and analysis → Private vulnerability reporting → Enable`

Once it's on, the /security/advisories/new URL works for outside reporters and I'll file there.

Alternatively, if you'd prefer I email the report directly, let me know an address and I'll route it that way. I have two additional lower-severity findings from the same audit pass that I'd also send privately.

Thanks.
Aurelian Jibleanu
ArgosBrain

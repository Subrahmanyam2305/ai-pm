---
title: 'Security: please enable private vulnerability reporting'
type: issue
slug: issue-579
createdAt: '2026-05-03T10:28:22Z'
number: 579
state: open
labels: []
author: zts212653
assignees: []
comments: 0
created_at: '2026-05-03T10:28:22Z'
url: 'https://github.com/garrytan/gbrain/issues/579'
---
# Security: please enable private vulnerability reporting

**State**: open | **Labels**: none
**Author**: zts212653 | **Comments**: 0

Hi — we found a security-relevant issue in the v0.26 HTTP MCP OAuth path while reviewing GBrain's source code.

Your `SECURITY.md` directs reporters to use [GitHub private security advisories](https://github.com/garrytan/gbrain/security/advisories/new), but private vulnerability reporting is not currently enabled on this repository, so external reporters cannot submit advisories.

Could you enable it under **Settings → Code security → Private vulnerability reporting**? Once enabled, we'll submit the full report through the proper channel.

The issue affects the trust boundary between local and remote MCP callers. We're holding details until a private channel is available.

Thank you for GBrain — it's genuinely well-built software.

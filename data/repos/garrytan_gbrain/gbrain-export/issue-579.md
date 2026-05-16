---
title: 'Security: please enable private vulnerability reporting'
type: issue
tags:
  - issue
---
# Security: please enable private vulnerability reporting

**State**: open | **Labels**: none
**Author**: zts212653 | **Comments**: 0

Hi — we found a security-relevant issue in the v0.26 HTTP MCP OAuth path while reviewing GBrain's source code.

Your `SECURITY.md` directs reporters to use [GitHub private security advisories](https://github.com/garrytan/gbrain/security/advisories/new), but private vulnerability reporting is not currently enabled on this repository, so external reporters cannot submit advisories.

Could you enable it under **Settings → Code security → Private vulnerability reporting**? Once enabled, we'll submit the full report through the proper channel.

The issue affects the trust boundary between local and remote MCP callers. We're holding details until a private channel is available.

Thank you for GBrain — it's genuinely well-built software.

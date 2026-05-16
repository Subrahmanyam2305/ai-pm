---
title: >-
  frontmatter validate --fix derives wrong path-prefixed slug when invoked via
  CLI vs daemon
type: issue
slug: issue-565
createdAt: '2026-05-02T00:38:50Z'
number: 565
state: closed
labels: []
author: SeanGearin
assignees: []
comments: 0
created_at: '2026-05-02T00:38:50Z'
closed_at: '2026-05-07T21:09:15Z'
url: 'https://github.com/garrytan/gbrain/issues/565'
---
# frontmatter validate --fix derives wrong path-prefixed slug when invoked via CLI vs daemon

**State**: closed | **Labels**: none
**Author**: SeanGearin | **Comments**: 0

Running gbrain frontmatter validate <path> --fix --dry-run --json produces an "expected" slug that includes the absolute filesystem path prefix, while the same SLUG_MISMATCH error surfaced from the live sync daemon shows the brain-root-relative slug.
CLI invocation output:
does not match path-derived slug "root/projects/virgil-sean/context/priorities/active/<file>"
Daemon (journalctl -u gbrain-proxy.service) output for the same file:
does not match path-derived slug "context/priorities/active/<file>"
Environment:

gbrain v0.22.9 (source at /root/gbrain/)
Brain root managed by the daemon: /root/projects/virgil-sean/
Daemon invocation: mcp-proxy --host 127.0.0.1 --port 8787 -- /root/.bun/bin/gbrain serve
CLI invocation tried: both gbrain frontmatter validate /root/projects/virgil-sean/context --fix --dry-run --json and gbrain frontmatter validate context --fix --dry-run --json from inside /root/projects/virgil-sean/. Both produce the same absolute-path-prefixed expected slug.

Impact: Running --fix without --dry-run would write ~142 files with slugs like root/projects/virgil-sean/context/..., tying them to one machine's literal filesystem path and breaking every other consumer of the brain (Worker, MCP clients, downstream sync targets).
Question: Is there a flag or env var that tells the CLI which brain-root to derive against, or is this a CLI/daemon parity bug? If the latter, happy to test a patch.
Context: Hit this trying to repair 281 SLUG_MISMATCH files from the v0.22.4 frontmatter-guard rollout. Sync is unblocked via --skip-failed; the broken files remain acknowledged-as-failed pending the right --fix invocation.

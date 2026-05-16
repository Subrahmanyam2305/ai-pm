---
title: >-
  Add policy enforcement for destructive MCP tools (delete_page, put_page,
  sync_brain)
type: issue
slug: issue-84
createdAt: '2026-04-12T21:08:10Z'
number: 84
state: open
labels: []
author: L1AD
assignees: []
comments: 0
created_at: '2026-04-12T21:08:10Z'
url: 'https://github.com/garrytan/gbrain/issues/84'
---
# Add policy enforcement for destructive MCP tools (delete_page, put_page, sync_brain)

**State**: open | **Labels**: none
**Author**: L1AD | **Comments**: 0

---

GBrain exposes 37 MCP tools to connected agents. Most are read operations, but several can permanently modify or destroy data:

- `delete_page` — permanently removes a knowledge page
- `put_page` — overwrites existing page content with no confirmation
- `revert_version` — reverts a page, discarding the current version
- `sync_brain` — full resync can overwrite multiple pages at once

When an agent is connected via MCP, there's no enforcement layer between the agent deciding to call `delete_page` and the page being gone. The agent doesn't need to be malicious — a hallucination, a misunderstood instruction, or a loop is enough.

**Suggestion:** Consider adding support for [PolicyLayer/Intercept](https://github.com/policylayer/intercept), an open-source MCP proxy that enforces policies on tool calls before execution. It sits between the agent and the MCP server transparently.

Example policy for GBrain:

```yaml
version: "1"
default: allow

tools:
  delete_page:
    rules:
      - action: require_approval
        approval_timeout: 5m

  put_page:
    rules:
      - rate_limit: 10/minute

  revert_version:
    rules:
      - action: require_approval

  sync_brain:
    rules:
      - rate_limit: 1/hour

hide:
  - delete_page
```

This would:
- Hold `delete_page` and `revert_version` for human approval before executing
- Rate limit `put_page` to prevent runaway write loops
- Limit `sync_brain` to once per hour
- Optionally hide `delete_page` from the agent entirely

One line to set it up:

```
npx -y @policylayer/intercept init
```

Happy to contribute a starter policy file or docs section if useful.

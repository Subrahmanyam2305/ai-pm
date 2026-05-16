---
title: >-
  feat: Support claude-cli as alternative to Anthropic API for Minions subagent
  handler
type: issue
slug: issue-334
createdAt: '2026-04-22T17:41:19Z'
number: 334
state: open
labels: []
author: jarvisdoes
assignees: []
comments: 1
created_at: '2026-04-22T17:41:19Z'
url: 'https://github.com/garrytan/gbrain/issues/334'
---
# feat: Support claude-cli as alternative to Anthropic API for Minions subagent handler

**State**: open | **Labels**: none
**Author**: jarvisdoes | **Comments**: 1

## Problem

The Minions subagent handler (`src/core/minions/handlers/subagent.ts`) hardcodes the Anthropic SDK:

```typescript
import Anthropic from '@anthropic-ai/sdk';
const client: MessagesClient = deps.client ?? makeAnthropic().messages;
```

This requires `ANTHROPIC_API_KEY` with API credits. Users on **Claude Max subscription** (which uses OAuth via `claude-cli`) cannot use Minions without paying additional API costs.

## Proposed Solution

Add support for `claude-cli` as an alternative LLM backend. When `GBRAIN_USE_CLAUDE_CLI=1` is set, inject a `MessagesClient` adapter that shells out to `claude --print` instead of calling the Anthropic API directly.

### Implementation

I've implemented this locally with two changes:

1. **New file: `src/core/minions/handlers/claude-cli-adapter.ts`**
   - Implements `MessagesClient` interface
   - Shells out to `claude --print --model <model> --output-format json`
   - Parses response into Anthropic Message format

2. **Modified: `src/commands/jobs.ts` (~line 628)**
   ```typescript
   let subagentClient: MessagesClient | undefined;
   if (process.env.GBRAIN_USE_CLAUDE_CLI === '1') {
     const { makeClaudeCliClient } = await import('../core/minions/handlers/claude-cli-adapter.ts');
     subagentClient = makeClaudeCliClient();
   }
   worker.register('subagent', makeSubagentHandler({ engine, client: subagentClient }));
   ```

### Benefits

- Claude Max subscribers can use Minions at no additional cost
- No changes required for users with API keys (default behavior unchanged)
- Simple env var toggle

### Limitations of current local patch

- Tool use not yet supported (would need to parse tool_use blocks and handle tool_result injection)
- Token counting is approximate (claude-cli doesn't always return usage stats)

Happy to submit a PR if this approach looks reasonable.

---

**Environment:**
- gbrain 0.17.0 (commit 55ca498)
- macOS, bun runtime
- Claude Max subscription via claude-cli OAuth

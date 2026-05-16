---
title: >-
  auth: CLI positional-finder for authtakes-holders flag is absent  create skips
  name when -takes-holders flag is absent
type: issue
slug: issue-1037
createdAt: '2026-05-15T17:25:50Z'
number: 1037
state: open
labels: []
author: dcarolan1
assignees: []
comments: 0
created_at: '2026-05-15T17:25:50Z'
url: 'https://github.com/garrytan/gbrain/issues/1037'
---
# auth: CLI positional-finder for authtakes-holders flag is absent  create skips name when -takes-holders flag is absent

**State**: open | **Labels**: none
**Author**: dcarolan1 | **Comments**: 0

Affected version 
gbrain 0.33.1.1 — HEAD cb8d6d8 
Steps to reproduce 
gbrain auth create my-token-name
 (no --takes-holders flag — the v0.28 default-to-world path documented in reference/skillpack/migrations) 
Expected behavior 
A token is created with name = "my-token-name", default takes_holders = ["world"]. Per the v0.28 migration guide: 
Existing tokens default to permissions.takes_holders=["world"] — they see public claims only, never private hunches. 
Actual behavior 
The CLI either errors with name required or silently creates a token with an empty/wrong name, because the positional-argument finder treats the
literal name string as a flag-value to skip. 
Code reference 
src/commands/auth.ts:374 (the case 'create': branch in runAuth): 
const takesIdx = rest.indexOf('--takes-holders');
const takesHolders = takesIdx >= 0 && rest[takesIdx + 1]
? rest[takesIdx + 1].split(',').map(s => s.trim()).filter(Boolean)
: undefined;
const positional = rest.find(a => !a.startsWith('--') && a !== rest[takesIdx + 1]);
// ^^^^^^^^^^^^^^^^^^^^
// When --takes-holders is NOT in rest, takesIdx === -1.
// Then rest[takesIdx + 1] === rest[0] === the name positional itself,
// so the .find() skips the name as if it were a flag-value.
 The exclusion clause a !== rest[takesIdx + 1] is meant to skip the value of --takes-holders from positional candidates — but when
takesIdx === -1, JavaScript’s rest[-1 + 1] === rest[0] evaluates to the name itself, causing the finder to silently exclude it. 
Workaround 
Pass --takes-holders world explicitly to coax the CLI past the bug: 
gbrain auth create my-token-name --takes-holders world
 This is what we used Day 19 during the MCP bridge stand-up token creation. The world value matches the documented default, so behavior is
unchanged — but the workaround obscures intent and surprises users who follow the documented “just pass a name” usage. 
Severity / impact 
Convenience / documentation drift — workaround is one extra flag, but: - Contradicts the documented v0.28 default-to-world behavior - Surprises
new operators following INSTALL_FOR_AGENTS.md - Silently swallows the name positional rather than erroring loudly 
Suggested fix 
Guard the exclusion clause against takesIdx === -1: 
const positional = rest.find(a => !a.startsWith('--')
&& (takesIdx < 0 || a !== rest[takesIdx + 1]));
 Or cleaner: don’t compute rest[takesIdx + 1] when takesIdx < 0

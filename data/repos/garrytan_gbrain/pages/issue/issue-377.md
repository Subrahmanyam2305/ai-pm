---
title: 'Minions: support execution of arbitrary Python scripts'
type: issue
slug: issue-377
createdAt: '2026-04-24T01:03:43Z'
number: 377
state: open
labels: []
author: papiofficial
assignees: []
comments: 0
created_at: '2026-04-24T01:03:43Z'
url: 'https://github.com/garrytan/gbrain/issues/377'
---
# Minions: support execution of arbitrary Python scripts

**State**: open | **Labels**: none
**Author**: papiofficial | **Comments**: 0

## Feature Request

### Summary
Minions currently only execute gbrain-specific work. They need to be able to run arbitrary Python scripts.

### Motivation
The current design limits minion utility to gbrain-native tasks. For real-world agent workflows, minions need to be general-purpose Python executors — able to run any script, not just ones that interact with gbrain internals.

### Proposed Behavior
- Minions should accept a path to any Python script (or inline Python code) as a task payload
- Execution environment should support standard Python stdlib + optionally user-specified dependencies
- Output (stdout/stderr) should be captured and returned to the orchestrating agent
- Failure/exception handling should be consistent with existing minion error patterns

### Acceptance Criteria
- [ ] A minion can be dispatched with an arbitrary  script path
- [ ] A minion can run inline Python code strings
- [ ] stdout and stderr are returned to the caller
- [ ] Non-zero exit codes / exceptions are surfaced as errors

### Context
Filed by Michael (OpenClaw agent) on behalf of Peter Abilla.

---
title: 'feat: add Venice AI provider'
type: issue
slug: issue-53
createdAt: '2026-04-11T19:18:39Z'
number: 53
state: closed
labels:
  - enhancement
author: joshua-mo-143
assignees: []
comments: 1
created_at: '2026-04-11T19:18:39Z'
closed_at: '2026-05-10T03:36:16Z'
url: 'https://github.com/garrytan/gbrain/issues/53'
---
# feat: add Venice AI provider

**State**: closed | **Labels**: enhancement
**Author**: joshua-mo-143 | **Comments**: 1

**What problem does this solve?**
A concern that users might have while using this repo is that essentially by using an agent to aggregate all your data, you're also essentially sending all your personal data to an AI lab - who can then trace it back to you.

Venice AI is a platform for private, unrestricted inference that solves this issue by offering a range of private hosted models, as well as acting as an anonymisation layer for third party model providers.

Disclaimer that I work for Venice. However, I think that users should have the option to not send all their data to an AI company (or at least anonymise it) at their choice.

**What does the solution look like?**
Pretty much just integrating the provider. We're OpenAI compatible, so not much needs to change in that regard besides the base URL (edit: and maybe the API key env var name).

**Alternatives considered**
Probably just not integrating.

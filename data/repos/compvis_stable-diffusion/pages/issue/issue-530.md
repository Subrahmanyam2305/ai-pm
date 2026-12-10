---
title: 'An error in the line "trainer.fit(model,data)"'
type: issue
slug: issue-530
createdAt: '2022-12-09T02:14:20Z'
number: 530
state: open
labels: []
author: White1973
assignees: []
comments: 0
created_at: '2022-12-09T02:14:20Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/530'
---
# An error in the line "trainer.fit(model,data)"

**State**: open | **Labels**: none
**Author**: White1973 | **Comments**: 0

There is an error when I run this line "trainer.fit(model, data)" in main.py. It returns "*** RuntimeError: The `Callback.on_pretrain_routine_start` hook was removed in v1.8. Please use `Callback.on_fit_start` instead.". I can't find the solution on the internet, could you tell me how to tackle the issue.

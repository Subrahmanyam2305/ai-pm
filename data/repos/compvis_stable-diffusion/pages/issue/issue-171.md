---
title: Quick tip on how to use multiple GPU's
type: issue
slug: issue-171
createdAt: '2022-09-03T14:50:19Z'
number: 171
state: open
labels: []
author: youmebangbang
assignees: []
comments: 11
created_at: '2022-09-03T14:50:19Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/171'
---
# Quick tip on how to use multiple GPU's

**State**: open | **Labels**: none
**Author**: youmebangbang | **Comments**: 11

If you set your CUDA_VISIBLE_DEVICES env variable in the shell before running one of the scripts you can choose which GPU it will run on.  Then you can have multiple sessions running at once.

In windows: set CUDA_VISIBLE_DEVICES=[gpu number, 0 is first gpu]
In linux: export CUDA_VISIBLE_DEVICES=[gpu number]

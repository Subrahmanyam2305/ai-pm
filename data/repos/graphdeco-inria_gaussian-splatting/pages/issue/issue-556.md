---
title: Question about `reset_opacity()`
type: issue
slug: issue-556
createdAt: '2023-12-16T09:54:09Z'
number: 556
state: closed
labels: []
author: KosukeFukazawa
assignees: []
comments: 4
created_at: '2023-12-16T09:54:09Z'
closed_at: '2024-01-12T13:15:17Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/556'
---
# Question about `reset_opacity()`

**State**: closed | **Labels**: none
**Author**: KosukeFukazawa | **Comments**: 4

Hi, I couldn't find any of explanation of `reset_opacity()` in the paper.
In this repositry, the function appears to be called during optimization to force an opacity greater than 0.01 to 0.01.
https://github.com/graphdeco-inria/gaussian-splatting/blob/2eee0e26d2d5fd00ec462df47752223952f6bf4e/train.py#L123
https://github.com/graphdeco-inria/gaussian-splatting/blob/2eee0e26d2d5fd00ec462df47752223952f6bf4e/scene/gaussian_model.py#L210
What effect does this function have in optimization?

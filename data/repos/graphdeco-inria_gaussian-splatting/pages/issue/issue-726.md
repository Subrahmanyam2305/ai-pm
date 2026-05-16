---
title: How can I know which gaussians contribute to a certain rendering?
type: issue
slug: issue-726
createdAt: '2024-03-25T06:52:44Z'
number: 726
state: open
labels: []
author: wen-yuan-zhang
assignees: []
comments: 5
created_at: '2024-03-25T06:52:44Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/726'
---
# How can I know which gaussians contribute to a certain rendering?

**State**: open | **Labels**: none
**Author**: wen-yuan-zhang | **Comments**: 5

I have already known that I can use ``radii>0`` to filter the gaussians which project onto a certain view. However, I want to know which gaussians contribute to a certain rendering? Or,  which gaussians can receive grads after backpropagating during once rendering? Are there any interfaces about this?
A similar issue was #159, but I am not familiar with cuda and I cannot well understand it...

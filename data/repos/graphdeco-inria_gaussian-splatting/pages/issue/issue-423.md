---
title: Anyway to check the backward implementation of the gaussian rendering?
type: issue
slug: issue-423
createdAt: '2023-11-02T11:25:59Z'
number: 423
state: open
labels: []
author: sta105
assignees: []
comments: 2
created_at: '2023-11-02T11:25:59Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/423'
---
# Anyway to check the backward implementation of the gaussian rendering?

**State**: open | **Labels**: none
**Author**: sta105 | **Comments**: 2

Hello,

I am trying to improve the gaussian rendering code. However, when I use the torch.autograd.gradcheck to verify the correctness of the gradient computed by the cuda code, all the analytical gradients are so different from the numerical gradients (the same issue also occurs in the original implementation of diff_gaussian_rasterization). Is it any way to check if the backward part of the gaussian rendering is correct? Any ideas are appreciated.

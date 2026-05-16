---
title: Inconsistency for contribution calculation between forward and backward pass?
type: issue
slug: issue-1130
createdAt: '2025-01-06T03:09:53Z'
number: 1130
state: open
labels: []
author: Developer-KS
assignees: []
comments: 2
created_at: '2025-01-06T03:09:53Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1130'
---
# Inconsistency for contribution calculation between forward and backward pass?

**State**: open | **Labels**: none
**Author**: Developer-KS | **Comments**: 2

While going through the forward and backward cuda code in the diff-gaussian-rasterization module, I seem to find a slight inconsistency between the two passes (or maybe I have been mistaken). See the following two screenshot: 

![20250106105244](https://github.com/user-attachments/assets/06a0e206-6b8e-4d9c-9bec-5c94ab6ca2ff)

![20250106105855](https://github.com/user-attachments/assets/bcde0ac6-698a-40f3-89ad-9b73c9adaa71)

The first one is the forward pass and the second one is the backward pass. It seems the last contributor gaussian's (1- alpha) is not recorded in the final_T value in the forward pass while still being accounted for in the backward pass. Is this a mistake, or am I missing something here?

Also, why do we need this "test_T" in the forward pass anyway? Isn't it more clear to use T's value for the testing directly?

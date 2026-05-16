---
title: stray points in the trained point cloud.
type: issue
slug: issue-1202
createdAt: '2025-03-31T19:50:54Z'
number: 1202
state: open
labels: []
author: nisarg-ujjainkar
assignees: []
comments: 2
created_at: '2025-03-31T19:50:54Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1202'
---
# stray points in the trained point cloud.

**State**: open | **Labels**: none
**Author**: nisarg-ujjainkar | **Comments**: 2

I am training the model for lego scene from nerf-sythetic dataset. Here is ow the result looks like.

Render
![Image](https://github.com/user-attachments/assets/3e121241-6ca5-4939-af6c-a8771481af47)

GT
![Image](https://github.com/user-attachments/assets/14e7814c-34e2-40a1-9e0d-e465261325de)

My setup:

Code version: most recent comment.
Cuda: 12.2
Pytorch: 2.5.1

I have docker setup with an older commit , which does not have this issue. How do I fix this?

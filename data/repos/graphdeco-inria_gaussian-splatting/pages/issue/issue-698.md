---
title: >-
  How to get the coordinates of all 3D Gaussian points on the plane after each
  iteration
type: issue
slug: issue-698
createdAt: '2024-03-08T07:52:42Z'
number: 698
state: open
labels: []
author: 520jz
assignees: []
comments: 7
created_at: '2024-03-08T07:52:42Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/698'
---
# How to get the coordinates of all 3D Gaussian points on the plane after each iteration

**State**: open | **Labels**: none
**Author**: 520jz | **Comments**: 7

Hello, I checked the code and found that there is an all-zero matrix screen_point(means2D), which is used to store the gradient of the two-dimensional Gaussian ellipsoid, but when propagating forward, I found that this scree_point(means2D) is not passed into CUDA, which causes the array in it to be an all-0 matrix all the time, and can only get its gradient but not the coordinates
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/125104736/a76fc4e7-b141-44a1-9500-ab2ecb5cc949)
Now I want to get the coordinates of all Gaussian ellipsoids on a 2D plane, is there any way to do it？


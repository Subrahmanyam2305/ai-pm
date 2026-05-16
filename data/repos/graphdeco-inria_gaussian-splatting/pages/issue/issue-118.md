---
title: How about PointCloud-based Initialization for Training
type: issue
slug: issue-118
createdAt: '2023-08-24T07:59:36Z'
number: 118
state: open
labels: []
author: takatoyamada
assignees: []
comments: 8
created_at: '2023-08-24T07:59:36Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/118'
---
# How about PointCloud-based Initialization for Training

**State**: open | **Labels**: none
**Author**: takatoyamada | **Comments**: 8

thank you for your excellent research and opening it.
I'd recently like to try to train the model with point cloud data that has its own position and color as the initial source of the gaussians splats, not only with the image inputs.
If it sounds possible for you, please teach me how you think to convert the color to the initial gaussian. I'm checking `GaussianModel.__init__` but still not sure about the proper way...

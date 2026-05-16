---
title: Poor Results From Synthetic Data Set
type: issue
slug: issue-614
createdAt: '2024-01-15T17:30:55Z'
number: 614
state: closed
labels: []
author: sepigraph
assignees: []
comments: 1
created_at: '2024-01-15T17:30:55Z'
closed_at: '2024-01-15T17:49:24Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/614'
---
# Poor Results From Synthetic Data Set

**State**: closed | **Labels**: none
**Author**: sepigraph | **Comments**: 1

Hello,

I'm looking to build splats from generated, synthetic, ColMap datasets.

When I create a dataset model (cameras, images, points3d), I can visually debug it in ColMap:

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/70975811/7094aaa0-9d96-4310-9c08-c24758609bb6)

As we can see, we can view the camera spiral sequence and its observations.
Because it is synthetic data, I can track with 100% accuracy observations across all images and their triangulated position in space. This should result in _really_ good results, right? But here is the resulting output:

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/70975811/9073f2da-e159-4800-b901-653c44d807e0)

It appears that there is still some confusion during training. The points appear twisted in the result. I'd like to know if gaussian-splatting requires something else in the data to correct this? AFAIK, gaussian-splatting just needs the data in ColMap format, and in its proper folder structure (/images, /sparse/0/, etc).

Because I can control the amount of observations, we should have no issue resolving even visually bland models, right? Here's an image from the sequence:

![frame_58](https://github.com/graphdeco-inria/gaussian-splatting/assets/70975811/ec65c4b3-1105-4a3b-952a-a01e493024dc)


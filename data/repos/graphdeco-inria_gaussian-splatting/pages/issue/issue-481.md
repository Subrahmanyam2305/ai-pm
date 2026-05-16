---
title: Unable to compute metrics for model output/lego
type: issue
slug: issue-481
createdAt: '2023-11-18T10:36:55Z'
number: 481
state: open
labels: []
author: yangqinhui0423
assignees: []
comments: 20
created_at: '2023-11-18T10:36:55Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/481'
---
# Unable to compute metrics for model output/lego

**State**: open | **Labels**: none
**Author**: yangqinhui0423 | **Comments**: 20

Hello，everyone！
I trained it on the NeRF-synthetic dataset, and it worked, and it rendered. But when I run **python metrics.py -m output/lego**, I get an error saying **Unable to compute metrics for model output/lego**. 
![1](https://github.com/graphdeco-inria/gaussian-splatting/assets/112925344/339293a8-c84c-46f6-b62a-a160866c5560)
![2](https://github.com/graphdeco-inria/gaussian-splatting/assets/112925344/4d6b8b56-23d6-4012-bc45-5fa979e3e5e4)


Has anyone encountered a similar problem and knew how to solve it?
PS：I was able to compute metrics on the Mip-NeRF360 dataset after colmap.

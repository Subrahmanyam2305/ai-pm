---
title: About the FPS on the MipNerf360 dataset in the original paper.
type: issue
slug: issue-422
createdAt: '2023-11-02T10:08:47Z'
number: 422
state: open
labels: []
author: AlbertHuyb
assignees: []
comments: 4
created_at: '2023-11-02T10:08:47Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/422'
---
# About the FPS on the MipNerf360 dataset in the original paper.

**State**: open | **Labels**: none
**Author**: AlbertHuyb | **Comments**: 4

I tried to reproduce the FPS number on the mipnerf360 dataset but failed.

Specifically, I set up the environments following the instructions in README, and then evaluated the models after training with the render.py script on an A6000 GPU. 
I measured the rendering time of the test images at 1080p resolution on all the 9 scenes. But the average rendering speed tends to be around 85 FPS, which is far from that reported.

Could you provide any suggestions?

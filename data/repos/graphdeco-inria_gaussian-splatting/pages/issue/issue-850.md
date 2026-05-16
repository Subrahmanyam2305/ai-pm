---
title: basic question from beginner of 3d reconstruction using 3DGS
type: issue
slug: issue-850
createdAt: '2024-06-15T15:19:30Z'
number: 850
state: open
labels: []
author: RickMaruyama
assignees: []
comments: 1
created_at: '2024-06-15T15:19:30Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/850'
---
# basic question from beginner of 3d reconstruction using 3DGS

**State**: open | **Labels**: none
**Author**: RickMaruyama | **Comments**: 1

Hello! I am trying to start 3d reconstruction with your 3DGS software.
I'd like to ask some basic questions. 

1. Does 3DGS needs camera intrinsic parameter? It just helps 3D quality, or it is must to have?
2. I am using Colmap to make SfM as prerequisite before train.py used to make 3DGS .ply file. I put 2800 images using basic gpu 16GB VRAM (10 fps from a movie), then takes nearly 30 hours to make a .ply for 3DGS. Do you know any good way to speed it up? like other tool.
3. so I should put .ply to train.py, right? or what do you mean "Colmap dataset" in readme?
Thank you for your kind advice!

---
title: Cannot run real-time viewer
type: issue
slug: issue-65
createdAt: '2023-07-31T10:22:23Z'
number: 65
state: closed
labels: []
author: ricshaw
assignees: []
comments: 14
created_at: '2023-07-31T10:22:23Z'
closed_at: '2023-08-02T13:43:51Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/65'
---
# Cannot run real-time viewer

**State**: closed | **Labels**: none
**Author**: ricshaw | **Comments**: 14

Hello,

I have trained on the nerf synthetic drums scene,  but I cannot get the real-time viewer to work:

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/9107279/4e3f84fe-0f55-4994-8224-f5a90435c5e9)

What is going on here? These mesh files don't exist.
In the source directory, a file nerf_synthetic/drums/points3d.ply has appeared.
And in the output directory, there are the following .ply files:
output/drums/input.ply
output/drums/point_cloud/iteration_30000/point_cloud.ply

So why is it looking for drums., drums.ply, drums.obj ?

I trained the model with the command:
python3 train.py \
-s /storage/local/datasets/richards/nerf/nerf_synthetic/drums \
-m output/drums \
-r 4 \
-w \
--sh_degree 2 \
--iterations 30000 \
--save_iterations 30000 \
--checkpoint_iterations 30000 \
--eval

and I am trying the run the viewer with the command:
./SIBR_viewers/install/bin/SIBR_gaussianViewer_app -m output/drums/

Can you help please?

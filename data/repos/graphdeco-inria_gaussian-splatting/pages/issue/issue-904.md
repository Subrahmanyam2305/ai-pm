---
title: Cloned Points Not Moving Along Gradient Direction
type: issue
slug: issue-904
createdAt: '2024-07-24T09:44:44Z'
number: 904
state: open
labels: []
author: Metro1998
assignees: []
comments: 1
created_at: '2024-07-24T09:44:44Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/904'
---
# Cloned Points Not Moving Along Gradient Direction

**State**: open | **Labels**: none
**Author**: Metro1998 | **Comments**: 1

Hi,
First of all, thank you very much for open-sourcing such excellent work.
I've been working on a point cloud densification process, and I noticed that during the cloning of points, the new points are not being moved along the gradient direction. But you have mentioned in the paper

> For this, it is preferable to clone the Gaussians, by simply creating a copy of the same size, and moving it in the direction of the positional gradient.

Here is the relevant part of the code:
https://github.com/graphdeco-inria/gaussian-splatting/blob/472689c0dc70417448fb451bf529ae532d32c095/scene/gaussian_model.py#L374C5-L388C1

As you can see, the cloned points (new_xyz) are just the same as the original points. They are not moved in the direction of the gradient. Is this final implementation what you originally intended?

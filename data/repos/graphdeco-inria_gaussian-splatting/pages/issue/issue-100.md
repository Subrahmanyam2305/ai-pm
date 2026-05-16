---
title: Coordinate systems
type: issue
slug: issue-100
createdAt: '2023-08-18T11:24:37Z'
number: 100
state: closed
labels: []
author: jakubcerveny
assignees: []
comments: 19
created_at: '2023-08-18T11:24:37Z'
closed_at: '2023-08-24T21:32:55Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/100'
---
# Coordinate systems

**State**: closed | **Labels**: none
**Author**: jakubcerveny | **Comments**: 19

Hi, thanks for making this amazing work available!

I'm trying to convert my own data to the NeRF format so I can process it with `train.py`, but I'm having some trouble with the coordinate systems.

Do the NeRF import functions follow the conventions described here: https://docs.nerf.studio/en/latest/quickstart/data_conventions.html ?

I.e., is the `transform_matrix` expected to contain columns with camera X (right), Y (up), Z (back) axes, and the camera position? Inside your code I see it is inverted to become the world-to-camera matrix, but what is the meaning of the transpose and the sign flips in `readCamerasFromTransforms:191-193`? 

I have several cameras that share the same position, i.e., they have the same last column in `transform_matrix`, but in the SIBR viewer they no longer keep the same position :-/

Also, in what coordinate system is the initial point cloud expected? I suspect internally the COLMAP system is used for the world coordinates (Y down, Z forward), is that correct?

Thank you,
Jakub


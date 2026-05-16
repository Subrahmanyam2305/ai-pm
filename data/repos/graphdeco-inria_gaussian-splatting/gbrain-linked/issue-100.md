---
title: Coordinate systems
type: issue
tags:
  - issue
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


---
title: How to rotate the Gaussians?
type: issue
tags:
  - issue
---
# How to rotate the Gaussians?

**State**: closed | **Labels**: none
**Author**: ricshaw | **Comments**: 38

Hi, thanks for the great work.
I want to edit my trained model by applying affine transformations to move it.
I can translate and scale the Gaussians just fine, but I am struggling with the rotations.
Say I want to rotate my entire pointcloud by 90 degrees; I rotate the 3D points gaussians._xyz, but how do I change  gaussians._rotation which is stored as quaternions?


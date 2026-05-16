---
title: Bug or feature? culling gaussians with large footprint in viewspace
type: issue
tags:
  - issue
---
# Bug or feature? culling gaussians with large footprint in viewspace

**State**: closed | **Labels**: none
**Author**: hanyanghyhyhy | **Comments**: 1

one interesting thing I found is that trying to cull gaussians with large footprint in viewspace does not work, since in function `densify_and_split` and `densify_and_clone`, the  `densification_postfix` will be called and thus `max_radii2D` will be set to all zero before the culling precedure.

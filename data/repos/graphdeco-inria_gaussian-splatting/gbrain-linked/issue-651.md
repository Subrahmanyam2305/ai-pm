---
title: 'Bug: Rotation normalization'
type: issue
tags:
  - issue
---
# Bug: Rotation normalization

**State**: closed | **Labels**: none
**Author**: LoickCh | **Comments**: 1

Hey,

Why in https://github.com/graphdeco-inria/gaussian-splatting/blob/main/scene/gaussian_model.py#L118, the rotation is got using ```self._rotations``` instead of ```self.get_rotation``` ?

It looks like we need normalization, as it is commented in the diff-gaussian-rasterizer but it is not constrained there.

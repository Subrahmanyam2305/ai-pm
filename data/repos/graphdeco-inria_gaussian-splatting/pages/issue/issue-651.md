---
title: 'Bug: Rotation normalization'
type: issue
slug: issue-651
createdAt: '2024-02-07T09:07:51Z'
number: 651
state: closed
labels: []
author: LoickCh
assignees: []
comments: 1
created_at: '2024-02-07T09:07:51Z'
closed_at: '2024-02-09T21:49:43Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/651'
---
# Bug: Rotation normalization

**State**: closed | **Labels**: none
**Author**: LoickCh | **Comments**: 1

Hey,

Why in https://github.com/graphdeco-inria/gaussian-splatting/blob/main/scene/gaussian_model.py#L118, the rotation is got using ```self._rotations``` instead of ```self.get_rotation``` ?

It looks like we need normalization, as it is commented in the diff-gaussian-rasterizer but it is not constrained there.

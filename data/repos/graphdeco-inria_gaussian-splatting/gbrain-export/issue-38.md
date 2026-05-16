---
title: Why is 'spatial_lr_scale' hard coded to 5?
type: issue
tags:
  - issue
  - question
---
# Why is 'spatial_lr_scale' hard coded to 5?

**State**: closed | **Labels**: question
**Author**: JonathonLuiten | **Comments**: 8


see this line:
https://github.com/graphdeco-inria/gaussian-splatting/blob/737f75406999ff1bc2196bd107bc89caf09afe88/scene/gaussian_model.py#L87

this used to be set based on self.spatial_lr_scale = spatial_lr_scale, and thus setting it to the initial radius calculated in data preproc.

Now it is hard coded to 5.

Is this better?

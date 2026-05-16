---
title: 'Some doubts regarding view projection and field of view. '
type: issue
slug: issue-144
createdAt: '2023-08-29T12:23:06Z'
number: 144
state: open
labels: []
author: coreqode
assignees: []
comments: 8
created_at: '2023-08-29T12:23:06Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/144'
---
# Some doubts regarding view projection and field of view. 

**State**: open | **Labels**: none
**Author**: coreqode | **Comments**: 8

Hello.
Thanks for an amazing work. I was trying this method on custom data, however there is a lot of noise in the geometry (even if I initialise point cloud using a mesh). However in case of synthetic data there is no noise in the optimised point clouds.

On looking the code carefully, I realized that [getProjectionMatrix](https://github.com/graphdeco-inria/gaussian-splatting/blob/0b3519bca56e0ab38f85d5aa15d8aae7f526a4fe/scene/cameras.py#L55) and [focal2fov](https://github.com/graphdeco-inria/gaussian-splatting/blob/0b3519bca56e0ab38f85d5aa15d8aae7f526a4fe/scene/dataset_readers.py#L92) are only valid when principal point cx and cy are center of the image pixels. If we get unbalanced (different from mid point) principal points from the calibration, we might get different fovs and view transform matrix?

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/18486587/e37f9ae0-b3fd-448f-9751-79fb313f3669)
<img width="676" alt="image" src="https://github.com/graphdeco-inria/gaussian-splatting/assets/18486587/0ef5d5d0-fccd-4de4-8ee9-9286c063248b">


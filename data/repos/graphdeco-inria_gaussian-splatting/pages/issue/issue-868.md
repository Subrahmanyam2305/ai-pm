---
title: >-
  Error with gradients when using camera with arbitrary principal points outside
  of Image Boundaries
type: issue
slug: issue-868
createdAt: '2024-06-25T11:01:19Z'
number: 868
state: open
labels: []
author: wagnva
assignees: []
comments: 2
created_at: '2024-06-25T11:01:19Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/868'
---
# Error with gradients when using camera with arbitrary principal points outside of Image Boundaries

**State**: open | **Labels**: none
**Author**: wagnva | **Comments**: 2

Hello,

I am currently trying to evaluate the use case of Gaussian Splatting for 3D-Reconstruction based on Satellite Imagery. 
Unfortunately the process used to approximate the satellite specific camera model into the required pinhole camera results in intrinsic camera parameters with arbitrary principal points, that can far exceed the size of the image.

One example camera intrinsics to show the large values:
<img src="https://github.com/graphdeco-inria/gaussian-splatting/assets/13369503/a1b68722-1872-419d-ad55-9fcec6e0bfce" width="350" />

After modifying the getProjectionMatrix to include the shift as described in issue #144 the initial projection of the SfM pointcloud can be seen correctly. Unfortunately the next few training iterations result in an unwanted shift of the gaussians outside of the camera field of view. 

**Timeseries of Training Iterations (Iteration 1 -> 5)**

<p float="left">
  <img src="https://github.com/graphdeco-inria/gaussian-splatting/assets/13369503/10c9e904-efbb-47a3-8b7e-e4a254c76f27" width="165" />
  <img src="https://github.com/graphdeco-inria/gaussian-splatting/assets/13369503/0e9ac3ea-6903-4e41-9ef3-624c726c1de4" width="165" /> 
  <img src="https://github.com/graphdeco-inria/gaussian-splatting/assets/13369503/3000155d-cf3d-43d1-ad3e-641e10cffe2f" width="165" />
  <img src="https://github.com/graphdeco-inria/gaussian-splatting/assets/13369503/1cba202d-72f5-49b9-8978-07add5fa5d8a" width="165" />
  <img src="https://github.com/graphdeco-inria/gaussian-splatting/assets/13369503/7c8dc1f7-71d1-4b0a-85cd-1f5060124e99" width="165" />
</p>

Has anyone made a similiar observation and/or has worked on modifying the code to handle arbitrary Principal Points correctly?


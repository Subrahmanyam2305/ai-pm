---
title: >-
  Any suggestions on using lidar point clouds to initialize 3dgs to reconstruct
  large scenes
type: issue
slug: issue-503
createdAt: '2023-11-29T09:36:36Z'
number: 503
state: closed
labels: []
author: Bin-ze
assignees: []
comments: 4
created_at: '2023-11-29T09:36:36Z'
closed_at: '2023-12-01T08:36:31Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/503'
---
# Any suggestions on using lidar point clouds to initialize 3dgs to reconstruct large scenes

**State**: closed | **Labels**: none
**Author**: Bin-ze | **Comments**: 4

I'm trying to reconstruct a relatively large indoor scene using the 3dgs algorithm, in this case using colmap can easily fail due to the large number of low texture and similar areas in the interior. So I tried exporting the point cloud and pose from polycam and from there, trained 3dgs.
It is worth noting that the point cloud obtained from polycam is about 50 times denser than using colmap and is very close to the surface of the object.
But in all current attempts, using dense pcd to initialize 3dgs cannot achieve satisfactory results. If anyone has any relevant experience, it would be greatly appreciated!

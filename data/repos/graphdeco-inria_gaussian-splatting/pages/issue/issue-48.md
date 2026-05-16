---
title: Question about `scene_extent`
type: issue
slug: issue-48
createdAt: '2023-07-21T08:11:56Z'
number: 48
state: closed
labels: []
author: XuyangBai
assignees: []
comments: 4
created_at: '2023-07-21T08:11:56Z'
closed_at: '2023-07-25T01:24:16Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/48'
---
# Question about `scene_extent`

**State**: closed | **Labels**: none
**Author**: XuyangBai | **Comments**: 4

Why is the scene_extent computed as the radius of camera center rather than for example something related to the initial pointcloud? In your implement, the cameras with the same trajectories but one set of camera facing inward and one set of cameras facing outward will have exactly the same scene_extent, but the former one may corresponds with a smaller scene. 

Also the resulting scene_extent is used to scale up the position learning rate. I still quite not understand why the learning rate should be proportional to the radius of camera center.

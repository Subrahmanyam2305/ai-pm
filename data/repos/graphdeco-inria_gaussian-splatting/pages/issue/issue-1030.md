---
title: How to get pointcloud's coordinate by depth?
type: issue
slug: issue-1030
createdAt: '2024-10-26T02:52:32Z'
number: 1030
state: open
labels: []
author: Dumeowmeow
assignees: []
comments: 2
created_at: '2024-10-26T02:52:32Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1030'
---
# How to get pointcloud's coordinate by depth?

**State**: open | **Labels**: none
**Author**: Dumeowmeow | **Comments**: 2

When I render the scene and get the depth map, I can get the depth value of each pixel. How can I use these depth values and the xy coordinates of the pixel to get the point cloud coordinates of the pixel in world coordinates? As far as I know, the getProjectionMatrix function yields NDC coordinates, so I can't directly multiply it by pixel coordinates. What should I do?

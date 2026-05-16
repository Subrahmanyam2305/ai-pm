---
title: Wired rendering results
type: issue
slug: issue-31
createdAt: '2023-07-13T16:05:40Z'
number: 31
state: closed
labels:
  - enhancement
author: Vilour
assignees: []
comments: 15
created_at: '2023-07-13T16:05:40Z'
closed_at: '2023-08-13T15:27:38Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/31'
---
# Wired rendering results

**State**: closed | **Labels**: enhancement
**Author**: Vilour | **Comments**: 15

If we move our views up and down, the color pattern will become strange. We could notice there is a plane seems like cut the whole scene half. The color becomes normal when our camera pose was reset to training view poses.
![动画1-min](https://github.com/graphdeco-inria/gaussian-splatting/assets/22342670/5b582b41-d24a-40b0-8fde-367049be3c69)
This phenomenon happens globally. This plane is located at certain height.
![动画2-min](https://github.com/graphdeco-inria/gaussian-splatting/assets/22342670/1419ce73-cfc2-4120-a41b-16001fe913d5)
Besides, we noticed when rendering the initial point clouds, some points are disappeared when the camera moves up and down.
![动画4-min](https://github.com/graphdeco-inria/gaussian-splatting/assets/22342670/fccee96e-2e4c-4615-b843-44737c3d74a6)
I am wandering if the issues were connected to raster? Are they actually the same problems?

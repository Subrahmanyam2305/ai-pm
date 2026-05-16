---
title: The proper way of getting C2W matrix from self.world_view_transform?
type: issue
slug: issue-1185
createdAt: '2025-03-10T07:27:49Z'
number: 1185
state: open
labels: []
author: justin4ai
assignees: []
comments: 3
created_at: '2025-03-10T07:27:49Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1185'
---
# The proper way of getting C2W matrix from self.world_view_transform?

**State**: open | **Labels**: none
**Author**: justin4ai | **Comments**: 3

Hi, 

thanks for your amazing code work, we are able to access to W2C matrix(= [self.world_view_transform](https://github.com/graphdeco-inria/gaussian-splatting/blob/main/scene/cameras.py#L86)) here.

However, the code for the function ```getWorld2View2``` is very tricky; [The function](https://github.com/graphdeco-inria/gaussian-splatting/blob/main/utils/graphics_utils.py#L38) that I'm confused with the way of getting the proper C2W matrix from ``` self.world_view_transform```.


Do I need to 1. transpose 0th and 1st dimension against ``` self.world_view_transform``` and 2. apply the inverse function (just following the exact reverse step)?

Thanks,
Junyeong Ahn

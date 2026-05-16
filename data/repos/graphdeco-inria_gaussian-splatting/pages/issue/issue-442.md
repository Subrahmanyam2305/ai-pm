---
title: maybe a bug to load images
type: issue
slug: issue-442
createdAt: '2023-11-08T07:03:47Z'
number: 442
state: closed
labels: []
author: zhao-yiqun
assignees: []
comments: 1
created_at: '2023-11-08T07:03:47Z'
closed_at: '2023-11-10T17:01:34Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/442'
---
# maybe a bug to load images

**State**: closed | **Labels**: none
**Author**: zhao-yiqun | **Comments**: 1

Hi contributors,

Thanks for your amazing work. When I try to use the rgba image,  I found that the code in this line may not be correct [loaded_mask](https://github.com/graphdeco-inria/gaussian-splatting/blob/main/utils/camera_utils.py#L46). where the code should be 
`if resized_image_rgb.shape[0] == 4:`, since the loaded rgba image in your code is (C, H, W) rather than (H, C, W).

Bests.

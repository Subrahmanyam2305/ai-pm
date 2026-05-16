---
title: maybe a bug to load images
type: issue
tags:
  - issue
---
# maybe a bug to load images

**State**: closed | **Labels**: none
**Author**: zhao-yiqun | **Comments**: 1

Hi contributors,

Thanks for your amazing work. When I try to use the rgba image,  I found that the code in this line may not be correct [loaded_mask](https://github.com/graphdeco-inria/gaussian-splatting/blob/main/utils/camera_utils.py#L46). where the code should be 
`if resized_image_rgb.shape[0] == 4:`, since the loaded rgba image in your code is (C, H, W) rather than (H, C, W).

Bests.

---
title: Bug in reading GT alpha mask
type: issue
tags:
  - issue
---
# Bug in reading GT alpha mask

**State**: open | **Labels**: none
**Author**: yihua7 | **Comments**: 0

Hi, thanks for the great work!
I just found that there exists a bug [here](https://github.com/graphdeco-inria/gaussian-splatting/blob/414b553ef1d3032ea634b7b7a1d121173f36592c/utils/camera_utils.py#L46).  The code should be modified to `if resized_image_rgb.shape[0] == 4:` since the image channel lies in the first dimension.

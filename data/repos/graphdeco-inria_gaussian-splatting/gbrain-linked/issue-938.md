---
title: report a bug in camera_utils.py
type: issue
tags:
  - issue
---
# report a bug in camera_utils.py

**State**: open | **Labels**: none
**Author**: shilei-ustcer | **Comments**: 0

https://github.com/graphdeco-inria/gaussian-splatting/blob/472689c0dc70417448fb451bf529ae532d32c095/utils/camera_utils.py#L46

`if resized_image_rgb.shape[1] == 4: `

should be 

`if resized_image_rgb.shape[0] == 4: `,   if I do not misunderstand.

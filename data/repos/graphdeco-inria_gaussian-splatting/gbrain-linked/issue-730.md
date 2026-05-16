---
title: Performance difference without shuffle camera and randomly pop viewpoint_cam
type: issue
tags:
  - issue
---
# Performance difference without shuffle camera and randomly pop viewpoint_cam

**State**: open | **Labels**: none
**Author**: TopGun34 | **Comments**: 0

hello,
Thanks for the great works! I have a question about the camera randomness, it will be greatly appreciated if any reply.
I did a experiment with shutdown the randomly pop viewpoint_cam:
1. set the shuffle with False in scene.init
2. get the viewpoint_cam sequentially in viewpoint_stack
3. count PSNR use all the input images

i find without random camera, there is a significant PSNR decline.
with my case, which has 187 images as input
**7000 iteration :without random  PSNR is around 18;  with random PSNR is around 35 **
**30000 iteration :without random  PSNR is around 31;  with random PSNR is around 42 **

i want to figure out why there is so big difference on PSNR without random camera
BTW, if we shuffle the camera every time when we fill the viewpoint_stack, why we need random pop camera again?

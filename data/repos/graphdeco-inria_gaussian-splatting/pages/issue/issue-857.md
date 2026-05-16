---
title: >-
  Why there is a second version of function of getting world-to-camera (i.e.
  getWorld2View and getWorld2View2)?
type: issue
slug: issue-857
createdAt: '2024-06-20T03:01:35Z'
number: 857
state: open
labels: []
author: shuyueW1991
assignees: []
comments: 0
created_at: '2024-06-20T03:01:35Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/857'
---
# Why there is a second version of function of getting world-to-camera (i.e. getWorld2View and getWorld2View2)?

**State**: open | **Labels**: none
**Author**: shuyueW1991 | **Comments**: 0

I see that `W2C = getWorld2View2(cam.R, cam.T)`, and the `getWorld2View2` (in graphics_utils.py) has more treatment to `cam_center` where: `C2W = np.linalg.inv(Rt)
    cam_center = C2W[:3, 3]
    cam_center = (cam_center + translate) * scale
    C2W[:3, 3] = cam_center
    Rt = np.linalg.inv(C2W)`. 
Since the default `translate` is a zero numpy. I couldn't see how this treatment matters. I am asking if there is significant different between the inputting `t` and `translate` here?   Please give a hint of understanding this, thanks!


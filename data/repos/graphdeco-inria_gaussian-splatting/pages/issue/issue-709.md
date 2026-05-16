---
title: different scale of gaussian splat is necessary
type: issue
slug: issue-709
createdAt: '2024-03-15T09:01:41Z'
number: 709
state: open
labels: []
author: auindoeee
assignees: []
comments: 0
created_at: '2024-03-15T09:01:41Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/709'
---
# different scale of gaussian splat is necessary

**State**: open | **Labels**: none
**Author**: auindoeee | **Comments**: 0

Setting an adjustable parameter of splat scale for background splat and foreground splat will get a better result of render. Otherwise,a suitable parameter for foreground maybe is too large to get a perfect background,that maybe cause some bad view.
when splat scale=0.5,the building seems perfect,but the roof is obscured by the splats of sky.If the splats of sky could get smaller solely,the view will be better. 
![F16F93F9-92C8-46c9-B661-44B499DD234E](https://github.com/graphdeco-inria/gaussian-splatting/assets/100079465/ae8f2710-009a-467f-9c3b-55066388857b)
I can't see the function ,if it's existed,please tell me.
Thanks for great work!

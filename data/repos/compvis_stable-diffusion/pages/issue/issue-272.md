---
title: Does dims=3 mean using Unet-3D?
type: issue
slug: issue-272
createdAt: '2022-09-13T16:57:32Z'
number: 272
state: open
labels: []
author: wenyihong
assignees: []
comments: 0
created_at: '2022-09-13T16:57:32Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/272'
---
# Does dims=3 mean using Unet-3D?

**State**: open | **Labels**: none
**Author**: wenyihong | **Comments**: 0

The comments mention that `dims` can be set to 3 when tackling 3D data. 
https://github.com/CompVis/stable-diffusion/blob/69ae4b35e0a0f6ee1af8bb9a5d0016ccb27e36dc/ldm/modules/diffusionmodules/openaimodel.py#L173
In stable diffusion, however, only Unet-2D is used. I'm wondering 
1. Does `dims=3` mean using Unet-3D?
2. Can Unet function correctly when setting `dim=3`?



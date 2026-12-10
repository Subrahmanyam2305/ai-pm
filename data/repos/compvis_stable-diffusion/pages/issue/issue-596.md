---
title: img2img parallel threading
type: issue
slug: issue-596
createdAt: '2023-01-27T12:37:03Z'
number: 596
state: open
labels: []
author: ulysses500
assignees: []
comments: 0
created_at: '2023-01-27T12:37:03Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/596'
---
# img2img parallel threading

**State**: open | **Labels**: none
**Author**: ulysses500 | **Comments**: 0

I am not able to use all the 20GB GPU memory to generate several images at the same time using img2img.

It seems to be due to the sync behavior of the DDIM sampler in the main step:

samples = sampler.decode(z_enc, c, t_enc, unconditional_guidance_scale=scale,unconditional_conditioning=uc,)

Do you have any suggestions on how to achieve this?

Note: this is not multi-processing as I would like to use one GPU from one graphic card.

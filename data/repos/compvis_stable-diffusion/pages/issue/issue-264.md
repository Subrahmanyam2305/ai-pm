---
title: Problem with latent shape
type: issue
slug: issue-264
createdAt: '2022-09-11T20:05:39Z'
number: 264
state: open
labels: []
author: SestoAle
assignees: []
comments: 0
created_at: '2022-09-11T20:05:39Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/264'
---
# Problem with latent shape

**State**: open | **Labels**: none
**Author**: SestoAle | **Comments**: 0

Hi,

I am experimenting with the txt2img.py script. When I run the script, it says `Working with z of shape (1, 4, 32, 32) = 4096 dimensions.`, as the config file says `image_size=32.` However, both the input of the Diffusion Model and the input to the Decoder is of shape `(1, 4, 64, 64)`. The decoder starts at `(1, 4, 64, 64)` and it upsamples the image to `(1, 4, 512, 512)` as expected.

Is this something intended or is there something that I do not understand?

Thanks,

- Alessandro



---
title: '[Discuss] Super-resolution with stable diffusion is not yet solved'
type: issue
slug: issue-299
createdAt: '2022-09-19T00:37:33Z'
number: 299
state: open
labels: []
author: fakyras
assignees: []
comments: 2
created_at: '2022-09-19T00:37:33Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/299'
---
# [Discuss] Super-resolution with stable diffusion is not yet solved

**State**: open | **Labels**: none
**Author**: fakyras | **Comments**: 2

tl;dr - Super-resolution is not yet solved problem -  latent diffusion models have huge potential with slight modifications to Unet architecture and training schedule.


I have taken up an ambitious idea to upsample one or two games from the 90's with the help of stable diffusion. However, at current state, stable diffusion alone is not suitable for the task, as upsampling existing low res images (i.e. 64x64 or lower) to 512x512 has much higher human-eye similarity expectations compared to just having a sketch for the `img2img` task.

I propose to do the super-resolution task during model training:
1) downsample an image by the factor of X (some float value between 1 and 8)
2) upsample an image by the factor X
3) use upsampled image in the encoder and original image in the decoder output
4) add value X to the Unet latent space (1 - default for no superresolution)

This way latent diffusion process might capture that super-resolution is expected. I believe that this would benefit not only images intended for super-resolution, but in a way all other image generation as well (you might pick X>1 as a parameter to tune during generation and may get more rich content in the image). 

This would also benefit the 'divide and conquer' approach people have been using to generate very high res images so far.


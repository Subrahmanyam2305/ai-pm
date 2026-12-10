---
title: pix2pix finetune on my custom dataset
type: issue
slug: issue-639
createdAt: '2023-03-03T05:33:13Z'
number: 639
state: open
labels: []
author: junghyun-avikus
assignees: []
comments: 0
created_at: '2023-03-03T05:33:13Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/639'
---
# pix2pix finetune on my custom dataset

**State**: open | **Labels**: none
**Author**: junghyun-avikus | **Comments**: 0

Hi,
I am wondering if it is reasonable to finetune the model model in my case.

What I am trying to achieve is basically a pix2pix conversion from a color image with 3 channels to a grey scale image with 1 channel captured by an infrared camera. 

There are two constraints in my datasets.
First, image resolutions in each domain differ. The color images have much larger resolution compared to the grey scale ir images.
Second, the fovs of two camera differ. Thus, images from each domain show slightly different views. Color images have broader views.

Due to the two constraints, I have been training CycleGAN instead of pix2pix for the past few days, but outputs have way too small resolutions, and results aren't satisfying.

Given the image translation in pixel-wise by stable diffusion is the sota, I was tempted to try the stable diffusion model on my use case. But I am not sure if it is reasonable task for the model.

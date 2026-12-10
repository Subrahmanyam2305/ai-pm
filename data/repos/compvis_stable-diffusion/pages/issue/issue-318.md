---
title: 'Proposal: Howto speedup Stable Diffusion by 30%'
type: issue
slug: issue-318
createdAt: '2022-09-25T14:27:46Z'
number: 318
state: open
labels: []
author: oss-roettger
assignees: []
comments: 1
created_at: '2022-09-25T14:27:46Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/318'
---
# Proposal: Howto speedup Stable Diffusion by 30%

**State**: open | **Labels**: none
**Author**: oss-roettger | **Comments**: 1

First of all, thank you for making SD publicly available! I’d like to give back a little.

While evaluating SD I found out that there is an additional way to speedup image generation - besides less ddim_steps: you can exit the sampling loops in DDIMSampler.ddim_sampling() and  DDIMSampler.decode() earlier if you use a intermediately predicted latent  'pred_x0' for the image generation instead of the final latent. The predicted latent is quite stable after 70% of the ddim_steps. This saves upto 30% of time or energy, so it would be a nice feature to be implemented for a new preview mode or for large batch processing.

I haven’t opened a pull request since to many files would be effected to pass through a preview switch, but I described and illustrated the idea and 4 lines of code hack to try out that modification here:
https://github.com/oss-roettger/stable-diffusion-speedup

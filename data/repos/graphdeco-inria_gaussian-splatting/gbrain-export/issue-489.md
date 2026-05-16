---
title: A small question regarding the gradient passed to the transmittance term
type: issue
tags:
  - issue
---
# A small question regarding the gradient passed to the transmittance term

**State**: closed | **Labels**: none
**Author**: RaymondJiangkw | **Comments**: 1

Hi! Thanks for your awesome work!

I am recently looking at the backward pass of the gradient calculation. It seems to me that the gradient passed to the transmittance $T$ term is missing, which affects the calculation of the gradient passed to the alpha $\alpha$ term.

Is it because the gradient passed from transmittance to alpha not easy to calculate (maybe incurring an additional loop beforehand), and the current approximation already achieves good performance? Or, am I missing something?

Thanks for your response in advance. :)

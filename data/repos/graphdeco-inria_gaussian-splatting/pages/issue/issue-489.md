---
title: A small question regarding the gradient passed to the transmittance term
type: issue
slug: issue-489
createdAt: '2023-11-21T19:32:38Z'
number: 489
state: closed
labels: []
author: RaymondJiangkw
assignees: []
comments: 1
created_at: '2023-11-21T19:32:38Z'
closed_at: '2023-12-02T00:09:36Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/489'
---
# A small question regarding the gradient passed to the transmittance term

**State**: closed | **Labels**: none
**Author**: RaymondJiangkw | **Comments**: 1

Hi! Thanks for your awesome work!

I am recently looking at the backward pass of the gradient calculation. It seems to me that the gradient passed to the transmittance $T$ term is missing, which affects the calculation of the gradient passed to the alpha $\alpha$ term.

Is it because the gradient passed from transmittance to alpha not easy to calculate (maybe incurring an additional loop beforehand), and the current approximation already achieves good performance? Or, am I missing something?

Thanks for your response in advance. :)

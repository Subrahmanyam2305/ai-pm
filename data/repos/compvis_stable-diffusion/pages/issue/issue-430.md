---
title: Make step size a varying parameter per image based on convergence?
type: issue
slug: issue-430
createdAt: '2022-10-26T07:28:12Z'
number: 430
state: open
labels: []
author: styfeng
assignees: []
comments: 0
created_at: '2022-10-26T07:28:12Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/430'
---
# Make step size a varying parameter per image based on convergence?

**State**: open | **Labels**: none
**Author**: styfeng | **Comments**: 0

Currently playing around with stable diffusion and it seems step size is a fixed parameter that you set at the beginning, and is used for every single image. 

Is there a way to have it vary per image based on convergence? Some images may converge to a decent final representation much quicker than others, so having it stop at an earlier step would make sense.

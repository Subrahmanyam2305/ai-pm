---
title: Issues with txt2img when n_samples > 12
type: issue
slug: issue-215
createdAt: '2022-09-07T12:57:30Z'
number: 215
state: open
labels: []
author: BeaverInGreenland
assignees: []
comments: 2
created_at: '2022-09-07T12:57:30Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/215'
---
# Issues with txt2img when n_samples > 12

**State**: open | **Labels**: none
**Author**: BeaverInGreenland | **Comments**: 2

I am encountering this problem when running the **txt2img.py** script. When I try to generate a batch of 20 samples, SD generates noisy granular images beyond the 12th sample.
Is it a limitation of all the Stable Diffusion models, I've used the model weights 1.1
![grid-0036](https://user-images.githubusercontent.com/105913473/188882766-2a8c7db7-c5e8-41e8-bd99-23abcef82801.png)
![grid-0035_resized](https://user-images.githubusercontent.com/105913473/188883304-aad2b67b-aa67-435a-8b1b-c73a6b5a9dde.png)


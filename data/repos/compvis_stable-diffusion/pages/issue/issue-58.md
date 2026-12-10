---
title: Checkpoint trained on only 256x256 data?
type: issue
slug: issue-58
createdAt: '2022-08-22T23:20:26Z'
number: 58
state: open
labels: []
author: carlini
assignees: []
comments: 9
created_at: '2022-08-22T23:20:26Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/58'
---
# Checkpoint trained on only 256x256 data?

**State**: open | **Labels**: none
**Author**: carlini | **Comments**: 9

The README says the v1.1 checkpoint was trained on 256x256 images and then fine-tuned on 512x512 images. Is there any way we can access this 256x256 model as a 1.0 checkpoint? There are various purposes where having a lower-resolution model is and would be more useful. For example, if I want to denoise Imagenet images, then the 256x256 model better matches the size of ImageNet and so might perform better than the 512x512 model.

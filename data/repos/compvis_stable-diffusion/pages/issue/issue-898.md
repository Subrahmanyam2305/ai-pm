---
title: >-
  Failed to finetune the pre-trained model of 'stable-diffusion-v1-4' on image
  inpainting task
type: issue
slug: issue-898
createdAt: '2025-08-17T07:15:01Z'
number: 898
state: open
labels: []
author: micklexqg
assignees: []
comments: 0
created_at: '2025-08-17T07:15:01Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/898'
---
# Failed to finetune the pre-trained model of 'stable-diffusion-v1-4' on image inpainting task

**State**: open | **Labels**: none
**Author**: micklexqg | **Comments**: 0

I finetuned the pre-trained model of 'stable-diffusion-inpainting' on image inpainting task, and all work well as the model is trained on  image inpainting. But when I finetuned with the pre-trained model of 'stable-diffusion-v1-4' which is trained on text-to-image, the loss is NaN and the result is pure black.

As the two models have different input channels for unet, I have changed the unet input channels of 'stable-diffusion-v1-4' to be fit for image inpainting task. So far, the code can run but the loss is NaN.  I do not know where is the problem, how to finetune  the pre-trained model of 'stable-diffusion-inpainting' on image inpainting task ? should I change some hyparameters? Any help will be appreciated, thanks!


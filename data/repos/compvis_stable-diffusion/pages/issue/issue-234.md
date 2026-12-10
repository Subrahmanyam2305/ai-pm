---
title: This Error with AutoEncoder started happening just hours ago
type: issue
slug: issue-234
createdAt: '2022-09-08T21:58:21Z'
number: 234
state: open
labels: []
author: newsbubbles
assignees: []
comments: 3
created_at: '2022-09-08T21:58:21Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/234'
---
# This Error with AutoEncoder started happening just hours ago

**State**: open | **Labels**: none
**Author**: newsbubbles | **Comments**: 3

```
     56 
     57         # encode the init image into latents and scale the latents
---> 58         init_latents = self.vae.encode(init_image.to(self.device)).sample()
     59         init_latents = 0.18215 * init_latents
     60 

AttributeError: 'AutoencoderKLOutput' object has no attribute 'sample'
```

I've tried to control the version of diffusers I am using with the Colab... but what gives?  Why did it all of the sudden stop working on all of my colabs?

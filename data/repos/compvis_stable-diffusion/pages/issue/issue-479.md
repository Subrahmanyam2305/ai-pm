---
title: Use custom checkpoint on script
type: issue
slug: issue-479
createdAt: '2022-11-13T19:50:57Z'
number: 479
state: open
labels: []
author: ErikDz
assignees: []
comments: 1
created_at: '2022-11-13T19:50:57Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/479'
---
# Use custom checkpoint on script

**State**: open | **Labels**: none
**Author**: ErikDz | **Comments**: 1

Hi, I'm running stablediffusion through a conda environment and the diffusers library.

Say my code looks like this:

```py
# make sure you're logged in with `huggingface-cli login`
from torch import autocast
from diffusers import StableDiffusionPipeline

pipe = StableDiffusionPipeline.from_pretrained(
	"CompVis/stable-diffusion-v1-4", 
	use_auth_token=True
).to("cuda")

prompt = "a photo of an astronaut riding a horse on mars"
with autocast("cuda"):
    image = pipe(prompt)["sample"][0]  
    
image.save("astronaut_rides_horse.png")
```

but I would like to use `foobar.cpkt` which is a checkpoint created after training dreambooth for a specific prompt.  Let's say it is specifically for the session `foo` which is a style.

Thus, how can I use the prompt "a photo of an astronaut riding a horse on mars on the style foo" with the code I showed previously?


---
title: 'KeyError: ''sample'''
type: issue
tags:
  - issue
---
# KeyError: 'sample'

**State**: closed | **Labels**: none
**Author**: berkay3500 | **Comments**: 4

My code was working just the other day, but now it is giving a key error, the pipeline is like this. Where do you think is the mistake?

device = "cuda"
pipe = StableDiffusionInpaintPipeline.from_pretrained(
    "CompVis/stable-diffusion-v1-4",
    use_auth_token=True
).to(device)

with autocast("cuda"):

images = pipe(prompt = "a wall painted red", 
                init_image=init_image, 
                mask_image=mask, 
                strength = 0.9
                # batch_size = 2, 
                # num_inference_steps = 50
                )["sample"]

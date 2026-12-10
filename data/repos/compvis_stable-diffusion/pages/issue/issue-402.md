---
title: 'KeyError: ''sample'''
type: issue
slug: issue-402
createdAt: '2022-10-19T21:34:02Z'
number: 402
state: closed
labels: []
author: berkay3500
assignees: []
comments: 4
created_at: '2022-10-19T21:34:02Z'
closed_at: '2022-10-20T06:49:51Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/402'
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

---
title: Different img2img results from DreamStudio
type: issue
slug: issue-411
createdAt: '2022-10-21T05:47:15Z'
number: 411
state: closed
labels: []
author: iutlu
assignees: []
comments: 2
created_at: '2022-10-21T05:47:15Z'
closed_at: '2024-07-07T10:53:41Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/411'
---
# Different img2img results from DreamStudio

**State**: closed | **Labels**: none
**Author**: iutlu | **Comments**: 2

I've been trying to reproduce the img2img results that I got from DreamStudio locally, using the CompVis SD repo, but with no success.

Here's the command I'm running locally:
`python scripts/img2img.py --prompt "hyperrealistic dslr film still of a person, face disguised as legumes, stunning 8 k octane comprehensive 3 d render, inspired by istvan sandorfi & greg rutkowski & unreal engine, perfect symmetry, dim volumetric cinematic lighting, extremely hyper - detailed, incredibly real lifelike attributes & flesh texture, intricate, masterpiece, artstation, stunning" --init-img /home/onur/Desktop/test.png --strength 0.56 --ddim_steps 25 --seed 290400995 --scale 7 --n_samples 1 --skip_grid`

So I have an init-img `test.png`, with resolution 512x512 (see below)

![test](https://user-images.githubusercontent.com/43642564/197120782-5111b533-9260-49db-8bcd-51f67ce30a8b.png)

And I run img2img on it with the prompt
```
hyperrealistic dslr film still of a person, face disguised as legumes, stunning 8 k octane comprehensive 3 d render, inspired by istvan sandorfi & greg rutkowski & unreal engine, perfect symmetry, dim volumetric cinematic lighting, extremely hyper - detailed, incredibly real lifelike attributes & flesh texture, intricate, masterpiece, artstation, stunning
```
(^some random prompt)

with
`strength=0.56`
`ddim-steps=25`
`seed=290400995`
`scale=7`

The output (with the 1.4 checkpoint) is:
![00070](https://user-images.githubusercontent.com/43642564/197121110-238217a5-3414-48ba-a3da-eeeb6faf2361.png)

Going over to DreamStudio, I configure it with the following settings:
`Cfg Scale=7`
`Steps=25`
`Number of Images=1`
`Sampler=ddim`
`Model=Stable Diffusion v1.4`
`Seed=290400995`
`CLIP Guidance=Off`
`Image Strength=44%` (the ranges seem to be flipped -- hence the 1-minus)

The output is:
![ds](https://user-images.githubusercontent.com/43642564/197121559-2dd85ea0-9a5b-4502-b850-077853341e0b.png)

I was wondering, am I missing something? Shouldn't I have gotten the same results with identical prompts, init-img, seed, and config? Is there some known explanation I'm not aware of?

Thanks!

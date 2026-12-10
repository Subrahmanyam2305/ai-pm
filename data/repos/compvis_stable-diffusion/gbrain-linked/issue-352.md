---
title: '`txt2img.py` killed upon start'
type: issue
tags:
  - issue
---
# `txt2img.py` killed upon start

**State**: closed | **Labels**: none
**Author**: h3x4g0ns | **Comments**: 11

I'm running a RTX 3090 with a Ryzen 5 3600 16gb RAM running on ARCH. Everytime I try to run `python scripts/txt2img.py --prompt "a photograph of an astronaut riding a horse" --plms` the following occurs.

```sh
Global seed set to 42
Loading model from models/ldm/stable-diffusion-v1/model.ckpt
Global Step: 470000
LatentDiffusion: Running in eps-prediction mode
DiffusionWrapper has 859.52 M params.
making attention of type 'vanilla' with 512 in_channels
Working with z of shape (1, 4, 32, 32) = 4096 dimensions.
making attention of type 'vanilla' with 512 in_channels
[1]    52429 killed     python scripts/txt2img.py --prompt  --plms
```

Looking at the resource monitor in linux, it's maxing out to 15.5gb RAM and then running kill. This makes no sense to me because users have reported to run models with significantly less RAM. Am I missing a key setting?

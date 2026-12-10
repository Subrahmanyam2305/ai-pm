---
title: How to generate MORE images?
type: issue
tags:
  - issue
---
# How to generate MORE images?

**State**: closed | **Labels**: none
**Author**: MojoJojo43 | **Comments**: 8

Hi all,

I am just trying to figure all of this out now that I have Diffusion up and running. Whenever I change the prompt to get more samples from something like this:

`python scripts/txt2img.py --prompt "my prompt" --plms --ckpt sd-v1-4.ckpt --skip_grid --n_samples 2 --outdir C:\Users\user\Pictures\Dream\Stable-Diffusion-Output`

to anything other than 2 like this:

`python scripts/txt2img.py --prompt "my prompt" --plms --ckpt sd-v1-4.ckpt --skip_grid --n_samples 3 --outdir C:\Users\user\Pictures\Dream\Stable-Diffusion-Output`

I keep receiving this error:

```
RuntimeError: CUDA error: unknown error
CUDA kernel errors might be asynchronously reported at some other API call,so the stacktrace below might be incorrect.
For debugging consider passing CUDA_LAUNCH_BLOCKING=1.
```

All I want is for the script to generate more than 4 images at a time, like maybe 10 or more.

What am I doing wrong?

Thanks!

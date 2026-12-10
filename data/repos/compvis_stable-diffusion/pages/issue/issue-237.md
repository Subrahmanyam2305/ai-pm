---
title: How to generate MORE images?
type: issue
slug: issue-237
createdAt: '2022-09-09T02:27:30Z'
number: 237
state: closed
labels: []
author: MojoJojo43
assignees: []
comments: 8
created_at: '2022-09-09T02:27:30Z'
closed_at: '2023-04-06T14:52:01Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/237'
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

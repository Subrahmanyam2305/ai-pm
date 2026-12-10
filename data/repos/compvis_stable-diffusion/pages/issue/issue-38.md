---
title: How harsh is 10GB VRAM requirement?
type: issue
slug: issue-38
createdAt: '2022-08-19T22:19:28Z'
number: 38
state: open
labels: []
author: MegaMraz
assignees: []
comments: 8
created_at: '2022-08-19T22:19:28Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/38'
---
# How harsh is 10GB VRAM requirement?

**State**: open | **Labels**: none
**Author**: MegaMraz | **Comments**: 8

I have 6GB VRAM, and here is what I got running txt2img:

RuntimeError: CUDA out of memory. Tried to allocate 1.50 GiB (GPU 0; 5.80 GiB total capacity; 4.12 GiB already allocated; 682.94 MiB free; 4.24 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF

with only options --prompt "tower" and --plms

Maybe I can reduce quality or something?

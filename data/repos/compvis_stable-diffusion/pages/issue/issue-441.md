---
title: cuda memory error
type: issue
slug: issue-441
createdAt: '2022-10-28T18:49:47Z'
number: 441
state: open
labels: []
author: slives-lab
assignees: []
comments: 4
created_at: '2022-10-28T18:49:47Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/441'
---
# cuda memory error

**State**: open | **Labels**: none
**Author**: slives-lab | **Comments**: 4

The script to generate image from text works (python scripts/txt2img.py --prompt "a photograph of an astronaut riding a horse" --plms ). However, the img2img script fails with a cuda error (python scripts/img2img.py --prompt "A fantasy landscape, trending on artstation" --init-img <path-to-img.jpg> --strength 0.8). 

RuntimeError: CUDA out of memory. Tried to allocate 8.00 GiB (GPU 0; 15.78 GiB total capacity; 8.17 GiB already allocated; 5.91 GiB free; 8.63 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF

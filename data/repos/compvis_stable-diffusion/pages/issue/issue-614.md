---
title: stable diffusion - Img2img error - CUDA out of Memory
type: issue
slug: issue-614
createdAt: '2023-02-14T19:37:05Z'
number: 614
state: open
labels: []
author: NiuDaVinci
assignees: []
comments: 1
created_at: '2023-02-14T19:37:05Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/614'
---
# stable diffusion - Img2img error - CUDA out of Memory

**State**: open | **Labels**: none
**Author**: NiuDaVinci | **Comments**: 1

ERROR:""RuntimeError: CUDA out of memory. Tried to allocate 5.86 GiB (GPU 0; 12.00 GiB total capacity; 8.03 GiB already allocated; 1.47 GiB free; 8.13 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation. See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF
Time taken: 1.32sTorch active/reserved: 8227/10464 MiB, Sys VRAM: 12288/12288 MiB (100.0%)""

I recently installed anaconda with stablediffusion-infinity. Now when I use the normal stable diffusion on my pc i get this error.

I'm super geeky noob, please explain like im 10 to me on how i solve the problem.



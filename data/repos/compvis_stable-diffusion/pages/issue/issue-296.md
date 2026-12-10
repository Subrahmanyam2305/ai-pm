---
title: 'CUDA out of memory, despite having enough memory to run'
type: issue
slug: issue-296
createdAt: '2022-09-17T23:43:48Z'
number: 296
state: closed
labels: []
author: nailuj29
assignees: []
comments: 12
created_at: '2022-09-17T23:43:48Z'
closed_at: '2025-12-12T20:23:15Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/296'
---
# CUDA out of memory, despite having enough memory to run

**State**: closed | **Labels**: none
**Author**: nailuj29 | **Comments**: 12

When trying to run prompts, I get the error 
```
CUDA out of memory. Tried to allocate 1.50 GiB (GPU 0; 11.77 GiB total capacity; 8.62 GiB already allocated; 723.12 MiB free; 8.74 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF
```
My card has 12GB of VRAM, which should be enough to run stable-diffusion.

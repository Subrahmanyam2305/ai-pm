---
title: How to increase allocated memory
type: issue
slug: issue-251
createdAt: '2022-09-09T23:36:17Z'
number: 251
state: open
labels: []
author: ghost
assignees: []
comments: 2
created_at: '2022-09-09T23:36:17Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/251'
---
# How to increase allocated memory

**State**: open | **Labels**: none
**Author**: ghost | **Comments**: 2

Whenever I try to generate a large image, I get this:

```
CUDA out of memory. Tried to allocate 5.06 GiB (GPU 0; 11.76 GiB total capacity; 
4.64 GiB already allocated; 4.41 GiB free; 5.14 GiB reserved in total by PyTorch)
If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation. 
See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF
```

I have 12GB of VRAM, so I would like for it to use more to allow me to generate larger images, is this possible?

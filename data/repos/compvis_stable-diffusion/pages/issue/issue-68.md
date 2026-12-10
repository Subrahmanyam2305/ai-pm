---
title: 'RuntimeError: CUDA out of memory when trying to run img2img.py'
type: issue
slug: issue-68
createdAt: '2022-08-23T15:37:38Z'
number: 68
state: closed
labels: []
author: bibyts
assignees: []
comments: 1
created_at: '2022-08-23T15:37:38Z'
closed_at: '2022-08-23T15:51:20Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/68'
---
# RuntimeError: CUDA out of memory when trying to run img2img.py

**State**: closed | **Labels**: none
**Author**: bibyts | **Comments**: 1

  Anyone know how to free up GPU memory allocation? I have plenty of memory, but for some reason only 610.39 MiB free. See below for error message:
----------------------------------------------------------
  File "c:\users\xxx\compvis_diffusion\ldm\modules\attention.py", line 180, in forward
    sim = einsum('b i d, b j d -> b i j', q, k) * self.scale
RuntimeError: CUDA out of memory. Tried to allocate 15.51 GiB (GPU 0; 24.00 GiB total capacity; 19.84 GiB already allocated; 610.39 MiB free; 20.63 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF


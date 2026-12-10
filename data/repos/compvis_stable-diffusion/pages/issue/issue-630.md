---
title: CUDA out of memory
type: issue
slug: issue-630
createdAt: '2023-02-23T22:50:35Z'
number: 630
state: open
labels: []
author: Astraha
assignees: []
comments: 4
created_at: '2023-02-23T22:50:35Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/630'
---
# CUDA out of memory

**State**: open | **Labels**: none
**Author**: Astraha | **Comments**: 4

`torch.cuda.OutOfMemoryError: . Tried to allocate 20.00 MiB (GPU 0; 6.00 GiB total capacity; 5.28 GiB already allocated; 0 bytes free; 5.34 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF`
How can i fix it ?

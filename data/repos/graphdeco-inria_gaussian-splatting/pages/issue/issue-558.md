---
title: CUDA out of memory
type: issue
slug: issue-558
createdAt: '2023-12-16T18:43:34Z'
number: 558
state: closed
labels: []
author: Le0m1
assignees: []
comments: 2
created_at: '2023-12-16T18:43:34Z'
closed_at: '2023-12-16T18:43:41Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/558'
---
# CUDA out of memory

**State**: closed | **Labels**: none
**Author**: Le0m1 | **Comments**: 2

RuntimeError: CUDA out of memory. Tried to allocate 42.00 MiB (GPU 0; 24.00 GiB total capacity; 53.19 GiB already allocated; 0 bytes free; 53.57 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF

I use rtx3090 24gb

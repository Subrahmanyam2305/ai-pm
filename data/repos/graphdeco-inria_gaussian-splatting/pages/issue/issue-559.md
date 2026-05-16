---
title: Memoty error
type: issue
slug: issue-559
createdAt: '2023-12-16T18:48:40Z'
number: 559
state: closed
labels: []
author: Le0m1
assignees: []
comments: 9
created_at: '2023-12-16T18:48:40Z'
closed_at: '2024-02-09T23:33:07Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/559'
---
# Memoty error

**State**: closed | **Labels**: none
**Author**: Le0m1 | **Comments**: 9

RuntimeError: CUDA out of memory. Tried to allocate 42.00 MiB (GPU 0; 24.00 GiB total capacity; 53.19 GiB already allocated; 0 bytes free; 53.57 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF

I have 3000 photos, is it possible to start training without degrading the quality of the photos
I use rtx3090 24gb

---
title: CUDA out of memory
type: issue
tags:
  - issue
---
# CUDA out of memory

**State**: closed | **Labels**: none
**Author**: Le0m1 | **Comments**: 2

RuntimeError: CUDA out of memory. Tried to allocate 42.00 MiB (GPU 0; 24.00 GiB total capacity; 53.19 GiB already allocated; 0 bytes free; 53.57 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF

I use rtx3090 24gb

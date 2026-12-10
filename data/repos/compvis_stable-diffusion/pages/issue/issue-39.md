---
title: CUDA out of memory
type: issue
slug: issue-39
createdAt: '2022-08-19T23:24:37Z'
number: 39
state: open
labels: []
author: MrRaymondLee
assignees: []
comments: 83
created_at: '2022-08-19T23:24:37Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/39'
---
# CUDA out of memory

**State**: open | **Labels**: none
**Author**: MrRaymondLee | **Comments**: 83

I'm receiving the following error but unsure how to proceed.  This is the output of setting `--n_samples 1`!  

```
RuntimeError: CUDA out of memory. Tried to allocate 1024.00 MiB (GPU 0; 8.00 GiB total capacity; 6.13 GiB already allocated; 0 bytes free; 6.73 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF
```

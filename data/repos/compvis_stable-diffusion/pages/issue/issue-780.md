---
title: '`RuntimeError: CUDA out of memory.` when using txt2img'
type: issue
slug: issue-780
createdAt: '2023-08-05T21:44:30Z'
number: 780
state: closed
labels: []
author: nautics889
assignees: []
comments: 1
created_at: '2023-08-05T21:44:30Z'
closed_at: '2023-08-05T21:45:45Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/780'
---
# `RuntimeError: CUDA out of memory.` when using txt2img

**State**: closed | **Labels**: none
**Author**: nautics889 | **Comments**: 1

Error log:
```
RuntimeError: CUDA out of memory. Tried to allocate 1024.00 MiB (GPU 0; 8.00 GiB total capacity; 6.14 GiB already allocated; 0 bytes free; 6.73 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF
```
Command:
```bash
$ python scripts/txt2img.py --prompt "a photograph of an astronaut riding a horse" --plms --n_samples 1
```
Graphical device:
NVIDIA GeForce RTX 2070 (8GB)


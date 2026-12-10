---
title: 'OutOfMemoryError: CUDA out of memory.'
type: issue
slug: issue-702
createdAt: '2023-04-18T21:30:05Z'
number: 702
state: open
labels: []
author: YukiroShinji
assignees: []
comments: 1
created_at: '2023-04-18T21:30:05Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/702'
---
# OutOfMemoryError: CUDA out of memory.

**State**: open | **Labels**: none
**Author**: YukiroShinji | **Comments**: 1

Hi everybody. need help on CUDA. I monitor the load on the processes. all processes are disabled, but the video card is loaded by 1-3% and RAM by half. although I have 16 gigabytes of RAM

OutOfMemoryError: CUDA out of memory. Tried to allocate 192.00 MiB (GPU 0; 4.00 GiB total capacity; 3.08 GiB already allocated; 0 bytes free; 3.47 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation. See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF
Time taken: 2m 24.41sTorch active/reserved: 3457/3576 MiB, Sys VRAM: 4096/4096 MiB (100.0%)

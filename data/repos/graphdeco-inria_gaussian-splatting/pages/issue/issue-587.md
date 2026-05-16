---
title: Cuda tried to allocate 67109892.01 GiB!
type: issue
slug: issue-587
createdAt: '2024-01-01T16:47:20Z'
number: 587
state: closed
labels: []
author: hengyelyu
assignees: []
comments: 2
created_at: '2024-01-01T16:47:20Z'
closed_at: '2024-02-09T23:16:08Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/587'
---
# Cuda tried to allocate 67109892.01 GiB!

**State**: closed | **Labels**: none
**Author**: hengyelyu | **Comments**: 2

I run the code I just cloned from GitHub and train on the mip-nerf-360 data set, but an error will be reported on some machines.

File "..anaconda3/envs/gs/lib/python3.8/site-packages/diff_gaussian_rasterization/__init__.py", line 92, in forward
    num_rendered, color, radii, geomBuffer, binningBuffer, imgBuffer = _C.rasterize_gaussians(*args)
torch.cuda.OutOfMemoryError: CUDA out of memory. Tried to allocate 67109892.01 GiB. GPU 0 has a total capacty of 23.69 GiB of which 17.17 GiB is free. Including non-PyTorch memory, this process has 6.51 GiB memory in use. Of the allocated memory 6.16 GiB is allocated by PyTorch, and 21.80 MiB is reserved by PyTorch but unallocated. If reserved but unallocated memory is large try setting 
max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF

This is strange, cuda is trying to allocate so much memory, and I have not modified any code; it can be trained normally on some machines, but not others; no matter what dataset is changed, it will always try to allocate so much 67109892.01 GiB.
I was wondering if anyone has had the same problem and if it has been resolved.

---
title: Cuda out of memory when calling the distCUDA2
type: issue
slug: issue-740
createdAt: '2024-04-07T09:38:49Z'
number: 740
state: open
labels: []
author: M1sak1-Mei
assignees: []
comments: 8
created_at: '2024-04-07T09:38:49Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/740'
---
# Cuda out of memory when calling the distCUDA2

**State**: open | **Labels**: none
**Author**: M1sak1-Mei | **Comments**: 8

At the same env，code could run with 3090, but when using Tesla V100 32g
File "***/gaussian-splatting/scene/gaussian_model.py", line 134, in create_from_pcd
    dist2 = torch.clamp_min(distCUDA2(torch.from_numpy(np.asarray(pcd.points)).float().cuda()), 0.0000001)
MemoryError: std::bad_alloc: cudaErrorMemoryAllocation: out of memory
python-BaseException 

3090 is using ubuntu22.04, V100 is ubuntu20.04
I have tried reinstall simple-knn,it does not work

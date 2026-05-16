---
title: Cuda out of memory when calling the distCUDA2
type: issue
slug: issue-961
createdAt: '2024-08-30T12:09:49Z'
number: 961
state: open
labels: []
author: moonagic
assignees: []
comments: 3
created_at: '2024-08-30T12:09:49Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/961'
---
# Cuda out of memory when calling the distCUDA2

**State**: open | **Labels**: none
**Author**: moonagic | **Comments**: 3

```
dist2 = torch.clamp_min(distCUDA2(torch.from_numpy(np.asarray(pcd.points)).float().cuda()), 0.0000001)
MemoryError: std::bad_alloc: cudaErrorMemoryAllocation: out of memory
```

My graphics card is RTX8000 with 48GB of memory. I also looked at #740, reconfigured the environment, and the problem persists.

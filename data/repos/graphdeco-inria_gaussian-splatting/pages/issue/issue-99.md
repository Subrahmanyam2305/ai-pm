---
title: 'MemoryError: bad allocation: cudaErrorMemoryAllocation: out of memory'
type: issue
slug: issue-99
createdAt: '2023-08-18T11:09:57Z'
number: 99
state: closed
labels: []
author: henrypearce4D
assignees: []
comments: 23
created_at: '2023-08-18T11:09:57Z'
closed_at: '2024-05-07T12:00:52Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/99'
---
# MemoryError: bad allocation: cudaErrorMemoryAllocation: out of memory

**State**: closed | **Labels**: none
**Author**: henrypearce4D | **Comments**: 23

We are seeing this error;

```
Traceback (most recent call last):
  File "train.py", line 216, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 35, in training
    scene = Scene(dataset, gaussians)
  File "C:\gaussian-splatting\scene\__init__.py", line 83, in _init_
    self.gaussians.create_from_pcd(scene_info.point_cloud, self.cameras_extent)
  File "C:\gaussian-splatting\scene\gaussian_model.py", line 134, in create_from_pcd
    dist2 = torch.clamp_min(distCUDA2(torch.from_numpy(np.asarray(pcd.points)).float().cuda()), 0.0000001)
MemoryError: bad allocation: cudaErrorMemoryAllocation: out of memory
```

Our system is an RTX5000 16gb, dataset for testing are 20 images at 1288x1857. Its the first time testing on this RTX5000 machine.


we see a GPU spike and then this error appears even with this low amount of images.

---
title: >-
  My computer uses an NVIDIA A100 GPU with 80GB of memory. Why do I still get an
  "out of memory" error when loading the point cloud into GPU memory?
type: issue
slug: issue-1221
createdAt: '2025-05-03T14:15:37Z'
number: 1221
state: open
labels: []
author: chanhoo
assignees: []
comments: 2
created_at: '2025-05-03T14:15:37Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1221'
---
# My computer uses an NVIDIA A100 GPU with 80GB of memory. Why do I still get an "out of memory" error when loading the point cloud into GPU memory?

**State**: open | **Labels**: none
**Author**: chanhoo | **Comments**: 2

My computer uses an NVIDIA A100 GPU with 80GB of memory.
Why do I still get an "out of memory" error when loading the point cloud into GPU memory?

[ INFO ] Encountered quite large input images (>1.6K pixels width), rescaling to 1.6K.
 If this is not desired, please explicitly specify '--resolution/-r' as 1 [03/05 20:50:54]
Loading Test Cameras [03/05 20:51:03]
Number of points at initialisation :  1281 [03/05 20:51:03]
Traceback (most recent call last):
  File "train.py", line 219, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 35, in training
    scene = Scene(dataset, gaussians)
  File "C:\gaussian-splatting\scene\__init__.py", line 83, in __init__
    self.gaussians.create_from_pcd(scene_info.point_cloud, self.cameras_extent)
  File "C:\gaussian-splatting\scene\gaussian_model.py", line 134, in create_from_pcd
    dist2 = torch.clamp_min(distCUDA2(torch.from_numpy(np.asarray(pcd.points)).float().cuda()), 0.0000001)
MemoryError: bad allocation: cudaErrorMemoryAllocation: out of memory

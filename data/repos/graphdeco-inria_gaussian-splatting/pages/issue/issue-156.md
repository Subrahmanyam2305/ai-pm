---
title: 'Bug? No difference 30000 with 50000, train with --iterations argument'
type: issue
slug: issue-156
createdAt: '2023-09-01T00:53:16Z'
number: 156
state: closed
labels: []
author: hecodeit
assignees: []
comments: 4
created_at: '2023-09-01T00:53:16Z'
closed_at: '2023-09-01T15:34:35Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/156'
---
# Bug? No difference 30000 with 50000, train with --iterations argument

**State**: closed | **Labels**: none
**Author**: hecodeit | **Comments**: 4

Training with:
```
python train.py -s data/bicycle/ --iterations 50000
```

log:
```
Training progress:  14%|██████                                     | 7000/50000 [05:20<47:50, 14.98it/s, Loss=0.0937450]
[ITER 7000] Evaluating train: L1 0.03856598660349846 PSNR 23.824575805664065 [31/08 22:43:31]

[ITER 7000] Saving Gaussians [31/08 22:43:31]
Training progress:  60%|█████████████████████████▏                | 30000/50000 [39:43<29:39, 11.24it/s, Loss=0.0586456]
[ITER 30000] Evaluating train: L1 0.02656959928572178 PSNR 27.107151794433594 [31/08 23:17:54]

[ITER 30000] Saving Gaussians [31/08 23:17:54]
Training progress: 100%|████████████████████████████████████████| 50000/50000 [1:10:02<00:00, 11.90it/s, Loss=0.0540809]

[ITER 50000] Saving Gaussians [31/08 23:48:12]
```

The output folder get iteration_7000, iteration_30000, iteration_50000 three point_cloud.ply files. The iteration_30000 version show same file size with iteration_50000. 

Using SIBR_gaussianViewer_app Real-Time Viewer, Loading 5775269 Gaussian splats, both --iteration 30000 with --iteration 50000

It's a bug?

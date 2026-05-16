---
title: Loss not going down and renders look bad
type: issue
slug: issue-17
createdAt: '2023-07-11T19:28:42Z'
number: 17
state: closed
labels: []
author: dllu
assignees: []
comments: 8
created_at: '2023-07-11T19:28:42Z'
closed_at: '2023-07-11T20:55:21Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/17'
---
# Loss not going down and renders look bad

**State**: closed | **Labels**: none
**Author**: dllu | **Comments**: 8

hi I'm running it like so:

```
python train.py --ip 0.0.0.0 --port 13379 -s $colmap -m $outdir
python render.py -m $outdir
```

The logs from train.py look like this:

```
Optimizing /home/danlu/debug/gaussian-splatting-2023-07-10
Output folder: /home/danlu/debug/gaussian-splatting-2023-07-10 [11/07 13:56:37]
Reading camera 1130/1130 [11/07 13:56:39]
Loading Training Cameras [11/07 13:56:39]
Loading Test Cameras [11/07 13:56:52]
Number of points at initialisation :  532404 [11/07 13:56:52]
Training progress:  23%|████████████████▌                                                      | 7000/30000 [01:45<04:24, 86.86it/s, Loss=0.2195082]
[ITER 7000] Evaluating train: L1 0.2186211347579956 PSNR 12.067031860351562 [11/07 13:58:39]

[ITER 7000] Saving Gaussians [11/07 13:58:39]
Training progress: 100%|█████████████████████████████████████████████████████████████████████▉| 30000/30000 [06:19<00:00, 78.99it/s, Loss=0.2308751]

[ITER 30000] Saving Gaussians [11/07 14:03:11]

Training complete. [11/07 14:03:13]
```

But the output looks very bad, almost all the frames in `$outdir/ are like this:

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/14482624/969ac1b8-7030-4745-ab1f-7a2224094479)

or like this:
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/14482624/cba91697-752d-4a3d-a370-e6ead904d6c3)

and only a few frames (around 5 out of over 1000 frames) have any sort of recognizable structure in them.

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/14482624/284ce567-4e8e-4b2c-912f-b89d5627d368)


On the other hand, using [taichi gaussian splatting](https://github.com/wanmeihuali/taichi_3d_gaussian_splatting) with the exact same dataset, the output looks very reasonable.

Does anyone have any ideas for the parameters that I might have to change?


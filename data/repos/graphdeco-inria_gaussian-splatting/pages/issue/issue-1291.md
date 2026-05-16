---
title: Saving Gaussians 段错误(核心已转储)
type: issue
slug: issue-1291
createdAt: '2025-11-11T12:23:46Z'
number: 1291
state: closed
labels: []
author: HduHestin
assignees: []
comments: 1
created_at: '2025-11-11T12:23:46Z'
closed_at: '2025-11-17T08:10:29Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1291'
---
# Saving Gaussians 段错误(核心已转储)

**State**: closed | **Labels**: none
**Author**: HduHestin | **Comments**: 1

Thank you for your previous great work! I use my own dataset(about 1000 images) and successfully build it.
Then i use under command:
`python train.py -s projects/colmap/buildings -r 8 --iterations 2770`
**outputs:**
> 2025-11-11 18:29:49,549 [INFO] Optimizing  
> 2025-11-11 18:29:49,603 [INFO] Output folder: ./output/b56bd86d-f 
> 2025-11-11 18:29:49,603 [INFO] Tensorboard not available: not logging progress
> Reading camera 1051/1051 [11/11 18:29:52]
> Loading Training Cameras [11/11 18:29:52]
> Loading Test Cameras [11/11 18:32:23]
> Number of points at initialisation :  492829 [11/11 18:32:23]
> Training progress: 100%█████████████████████████████████████████████████████████████████| 2770/2770 [01:01<00:00, 45.39it/s, Loss=0.2676234, Depth Loss=0.0000000]
> 2025-11-11 18:33:24,561 [INFO] 
> [ITER 2770] Saving  Gaussians
> 段错误 (核心已转储)

**looklike some errors occurred during the save phase.But when i use under command:**
`python train.py -s projects/colmap/buildings -r 8 --iterations 2760`
outputs:

> 2025-11-11 18:33:46,165 [INFO] Optimizing  
> 2025-11-11 18:33:46,244 [INFO] Output folder: ./output/cc1f9b01-9 
> 2025-11-11 18:33:46,244 [INFO] Tensorboard not available: not logging progress 
> Reading camera 1051/1051 [11/11 18:33:48]
> Loading Training Cameras [11/11 18:33:48]
> Loading Test Cameras [11/11 18:36:15]
> Number of points at initialisation :  492829 [11/11 18:36:15]
> Training progress: 100%|█████████████████████████████████████████████████████████████████| 2760/2760 [00:59<00:00, 46.26it/s, Loss=0.2379038, Depth Loss=0.0000000]
> 2025-11-11 18:37:15,034 [INFO] 
> [ITER 2760] Saving Gaussians
> 2025-11-11 18:37:34,872 [INFO] 
> Training complete.
> 2025-11-11 18:37:34,872 [INFO] 

it's great with 2760 iterations but bad with 2770 iterations.Why? Does anyone have the same problem as me?

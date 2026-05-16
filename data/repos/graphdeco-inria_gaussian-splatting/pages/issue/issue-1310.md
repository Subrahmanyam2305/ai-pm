---
title: Training Stuck at 0%
type: issue
slug: issue-1310
createdAt: '2026-01-25T10:49:52Z'
number: 1310
state: open
labels: []
author: algazahp
assignees: []
comments: 0
created_at: '2026-01-25T10:49:52Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1310'
---
# Training Stuck at 0%

**State**: open | **Labels**: none
**Author**: algazahp | **Comments**: 0

So I Already do the convert.py part and its success even it took like ~8 hours and doing the training but it shows :

Optimizing
Output folder: ./output/237b70d8-e [25/01 17:30:35]
Tensorboard not available: not logging progress [25/01 17:30:35]
Reading camera 1238/1238 [25/01 17:30:38]
Loading Training Cameras [25/01 17:30:38]
[ INFO ] Encountered quite large input images (>1.6K pixels width), rescaling to 1.6K.
 If this is not desired, please explicitly specify '--resolution/-r' as 1 [25/01 17:30:38]
Loading Test Cameras [25/01 17:34:53]
Number of points at initialisation :  866637 [25/01 17:34:53]
Training progress:   0%|                                                                     | 0/30000 [00:00<?, ?it/s]

and stuck at 0% for solid hours is it because my dataset is too large? the dataset i use is 1238 pictures i took from DJI drone and the pc specs i have is 

Intel(R) Core(TM) Ultra 9 285K   3.70 GHz
RTX 5090 VRAM 32 GB GDDR7
RAM 128 GB DDR5

is it normal the training took so long or there is something wrong?

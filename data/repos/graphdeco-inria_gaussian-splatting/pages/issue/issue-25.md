---
title: 'RuntimeError: Sizes of tensors must match except in dimension 0'
type: issue
slug: issue-25
createdAt: '2023-07-13T10:06:05Z'
number: 25
state: closed
labels: []
author: henrypearce4D
assignees: []
comments: 3
created_at: '2023-07-13T10:06:05Z'
closed_at: '2023-07-13T11:39:50Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/25'
---
# RuntimeError: Sizes of tensors must match except in dimension 0

**State**: closed | **Labels**: none
**Author**: henrypearce4D | **Comments**: 3

```
Tensorboard not available: not logging progress [13/07 01:10:31]
Reading camera 56/56 [13/07 01:10:31]
Loading Training Cameras [13/07 01:10:31]
Loading Test Cameras [13/07 01:11:08]
Number of points at initialisation :  26558 [13/07 01:11:08]
Training progress:  23%|█████████████████████▏                                                                     | 7000/30000 [09:00<34:06, 11.24it/s, Loss=0.0516592]Traceback (most recent call last):
  File "train.py", line 204, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations)
  File "train.py", line 99, in training
    training_report(tb_writer, iteration, Ll1, loss, l1_loss, iter_start.elapsed_time(iter_end), testing_iterations, scene, render, (pipe, background))
  File "train.py", line 162, in training_report
    images = torch.cat((images, image.unsqueeze(0)), dim=0)
RuntimeError: Sizes of tensors must match except in dimension 0. Expected size 2588 but got size 2589 for tensor number 1 in the list.
Training progress:  23%|█████████████████████▏                                                                     | 7000/30000 [09:01<29:39, 12.93it/s, Loss=0.0516592]
```
Images are 56 of around 3451 x 5178, I tried running with the auto 1.6k scaling and also with -r 2 and still get same type of error


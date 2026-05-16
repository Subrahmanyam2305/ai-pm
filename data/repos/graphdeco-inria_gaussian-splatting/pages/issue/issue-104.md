---
title: >-
  run error： ValueError: only one element tensors can be converted to Python
  scalars
type: issue
slug: issue-104
createdAt: '2023-08-22T08:11:10Z'
number: 104
state: closed
labels: []
author: tianxiaguixin002
assignees: []
comments: 1
created_at: '2023-08-22T08:11:10Z'
closed_at: '2023-09-07T06:55:27Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/104'
---
# run error： ValueError: only one element tensors can be converted to Python scalars

**State**: closed | **Labels**: none
**Author**: tianxiaguixin002 | **Comments**: 1

I run the code on my data,  when Training progress:  23%, error occur:

█████████▋                                                                                                                        Training progress:  23%|█████████████████▉                                                           | 7000/30000 [04:28<19:22, 19.78it/s, Loss=0.0469622]
[ITER 7000] Evaluating train: L1 0.032999453321099284 PSNR 24.910897445678714 [17/08 14:26:33]
<class 'torch.Tensor'> tensor([[0.4460],
        [0.2175],
        [0.9130],
        ...,
        [1.0000],
        [0.7575],
        [1.0000]], device='cuda:0') [17/08 14:26:33]
Traceback (most recent call last):
  File "train.py", line 217, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 104, in training
    training_report(tb_writer, iteration, Ll1, loss, l1_loss, iter_start.elapsed_time(iter_end), testing_iterations, scene, render, (pipe, background))
  File "train.py", line 187, in training_report
    tb_writer.add_histogram("scene/opacity_histogram", scene.gaussians.get_opacity, iteration)
ValueError: only one element tensors can be converted to Python scalars
Training progress:  23%|█████████████████▉                                                           | 7000/30000 [04:31<14:52, 25.78it/s, Loss=0.0469622]

result = scene.gaussians.get_opacity, the result becomes an vector, not one element . 
Please help me, thank you.



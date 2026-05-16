---
title: train.py run failed after repo update recently
type: issue
slug: issue-1070
createdAt: '2024-11-16T14:31:47Z'
number: 1070
state: closed
labels: []
author: yaoyutian
assignees: []
comments: 2
created_at: '2024-11-16T14:31:47Z'
closed_at: '2024-11-20T08:08:11Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1070'
---
# train.py run failed after repo update recently

**State**: closed | **Labels**: none
**Author**: yaoyutian | **Comments**: 2

Recently I update this repos,but  i can't run train.py with dataset which was trained successful with 3d gs output  , it now  failed,please help!

- error message
`(gaussian_splatting) D:\code\gaussian-splatting>python train.py -s data\test
Optimizing
Output folder: ./output/e0dd4006-3 [16/11 22:15:21]
Traceback (most recent call last):
  File "D:\code\gaussian-splatting\train.py", line 282, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "D:\code\gaussian-splatting\train.py", line 51, in training
    scene = Scene(dataset, gaussians)
  File "D:\code\gaussian-splatting\scene\__init__.py", line 44, in __init__
    scene_info = sceneLoadTypeCallbacks["Colmap"](args.source_path, args.images, args.depths, args.eval, args.train_test_exp)
AttributeError: 'GroupParams' object has no attribute 'depths'`

- Dateset:

![图片](https://github.com/user-attachments/assets/21ffbde8-e445-46a0-b602-ea4ed44d5435)

- failed:

![图片](https://github.com/user-attachments/assets/862f56ee-e47e-4ce5-9b08-c02f74f48c67)


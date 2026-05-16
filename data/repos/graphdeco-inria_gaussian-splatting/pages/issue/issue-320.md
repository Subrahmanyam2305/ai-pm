---
title: >-
  Error rtx 4080, Expected 4-dimensional input for 4-dimensional weight but got
  3-dimensional input of size
type: issue
slug: issue-320
createdAt: '2023-10-15T02:11:56Z'
number: 320
state: open
labels: []
author: aphixe
assignees: []
comments: 12
created_at: '2023-10-15T02:11:56Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/320'
---
# Error rtx 4080, Expected 4-dimensional input for 4-dimensional weight but got 3-dimensional input of size

**State**: open | **Labels**: none
**Author**: aphixe | **Comments**: 12

C:\Users\aphixe\anaconda3\envs\gaussian_splatting\lib\site-packages\torch\cuda\__init__.py:106: UserWarning:
NVIDIA GeForce RTX 4080 with CUDA capability sm_89 is not compatible with the current PyTorch installation.
The current PyTorch install supports CUDA capabilities sm_37 sm_50 sm_60 sm_61 sm_70 sm_75 compute_37.
If you want to use the NVIDIA GeForce RTX 4080 GPU with PyTorch, please check the instructions at https://pytorch.org/get-started/locally/

  warnings.warn(incompatible_device_warn.format(device_name, capability, " ".join(arch_list), device_name))
Output folder: ./output/69948d25-2 [14/10 18:51:11]
Tensorboard not available: not logging progress [14/10 18:51:11]
Reading camera 11/11 [14/10 18:51:11]
Converting point3d.bin to .ply, will happen only the first time you open the scene. [14/10 18:51:11]
Loading Training Cameras [14/10 18:51:11]
Loading Test Cameras [14/10 19:05:40]
Number of points at initialisation :  8040 [14/10 19:05:40]
Training progress:   0%|                                                                     | 0/20000 [00:00<?, ?it/s]Traceback (most recent call last):
  File "train.py", line 216, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 89, in training
    loss = (1.0 - opt.lambda_dssim) * Ll1 + opt.lambda_dssim * (1.0 - ssim(image, gt_image))
  File "E:\Documents\gaussian-splatting\utils\loss_utils.py", line 41, in ssim
    return _ssim(img1, img2, window, window_size, channel, size_average)
  File "E:\Documents\gaussian-splatting\utils\loss_utils.py", line 44, in _ssim
    mu1 = F.conv2d(img1, window, padding=window_size // 2, groups=channel)
RuntimeError: Expected 4-dimensional input for 4-dimensional weight [3, 1, 11, 11], but got 3-dimensional input of size [3, 610, 1402] instead
Training progress:   0%|

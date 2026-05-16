---
title: >-
  RuntimeError: Given groups=3, weight of size [3, 1, 11, 11], expected input[1,
  1, 1200, 1920] to have 3 channels, but got 1 channels instead
type: issue
slug: issue-733
createdAt: '2024-03-31T11:01:58Z'
number: 733
state: closed
labels: []
author: jiangyijin
assignees: []
comments: 3
created_at: '2024-03-31T11:01:58Z'
closed_at: '2024-04-01T14:10:02Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/733'
---
# RuntimeError: Given groups=3, weight of size [3, 1, 11, 11], expected input[1, 1, 1200, 1920] to have 3 channels, but got 1 channels instead

**State**: closed | **Labels**: none
**Author**: jiangyijin | **Comments**: 3

(gaussian_splatting) D:\3dgs\gaosi\gaussian-splatting> python train.py -s D:\shirtv1_colmap\roe1\light -m D:\shirtv1_colmap\roe1\light\3dgs_result -r 1
Optimizing D:\shirtv1_colmap\roe1\light\3dgs_result
<arguments.GroupParams object at 0x00000159CFEA7AC8> <arguments.GroupParams object at 0x00000159CFFAD5C8> <arguments.GroupParams object at 0x00000159C8EF6788> [7000, 30000] [7000, 30000, 30000] [] None -1 [31/03 18:52:43]
Output folder: D:\shirtv1_colmap\roe1\light\3dgs_result [31/03 18:52:43]
Tensorboard not available: not logging progress [31/03 18:52:43]
Reading camera 1716/1716 [31/03 18:52:46]
Loading Training Cameras [31/03 18:52:46]
Loading Test Cameras [31/03 18:53:37]
Number of points at initialisation :  185 [31/03 18:53:37]
Training progress:   0%|                                                                     | 0/30000 [00:00<?, ?it/s]Traceback (most recent call last):
  File "train.py", line 221, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 93, in training
    loss = (1.0 - opt.lambda_dssim) * Ll1 + opt.lambda_dssim * (1.0 - ssim(image, gt_image))
  File "D:\3dgs\gaosi\gaussian-splatting\utils\loss_utils.py", line 41, in ssim
    return _ssim(img1, img2, window, window_size, channel, size_average)
  File "D:\3dgs\gaosi\gaussian-splatting\utils\loss_utils.py", line 45, in _ssim
    mu2 = F.conv2d(img2, window, padding=window_size // 2, groups=channel)
RuntimeError: Given groups=3, weight of size [3, 1, 11, 11], expected input[1, 1, 1200, 1920] to have 3 channels, but got 1 channels instead
Training progress:   0%|                                                                     | 0/30000 [00:00<?, ?it/s]
I'm not sure why this issue occurred. I used over 2,000 images for the reconstruction.

---
title: Another illegal Cuda Error
type: issue
slug: issue-334
createdAt: '2023-10-18T13:06:20Z'
number: 334
state: closed
labels: []
author: Fanie-Visagie
assignees: []
comments: 12
created_at: '2023-10-18T13:06:20Z'
closed_at: '2023-11-03T05:07:52Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/334'
---
# Another illegal Cuda Error

**State**: closed | **Labels**: none
**Author**: Fanie-Visagie | **Comments**: 12

(gaussian_splatting) F:\gaussian-splatting>python train.py -s data\burner
Optimizing
Output folder: ./output/615d42c9-9 [18/10 20:51:30]
Tensorboard not available: not logging progress [18/10 20:51:30]
Reading camera 211/211 [18/10 20:51:33]
Loading Training Cameras [18/10 20:51:33]
[ INFO ] Encountered quite large input images (>1.6K pixels width), rescaling to 1.6K.
 If this is not desired, please explicitly specify '--resolution/-r' as 1 [18/10 20:51:33]
Loading Test Cameras [18/10 20:53:38]
Number of points at initialisation :  164424 [18/10 20:53:38]
Training progress:  23%|█████████▊                                | 7000/30000 [07:37<30:25, 12.60it/s, Loss=0.0900410]
[ITER 7000] Evaluating train: L1 0.04548098742961884 PSNR 22.65747871398926 [18/10 21:01:17]

[ITER 7000] Saving Gaussians [18/10 21:01:17]
Traceback (most recent call last):


Been getting BSOD all night !!
  File "train.py", line 216, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 83, in training
    render_pkg = render(viewpoint_cam, gaussians, pipe, background)
  File "F:\gaussian-splatting\gaussian_renderer\__init__.py", line 99, in render
    "visibility_filter" : radii > 0,
RuntimeError: CUDA error: an illegal memory access was encountered
CUDA kernel errors might be asynchronously reported at some other API call,so the stacktrace below might be incorrect.
For debugging consider passing CUDA_LAUNCH_BLOCKING=1.
Training progress:  23%|█████████▊                                | 7000/30000 [07:44<25:24, 15.09it/s, Loss=0.0900410]

(gaussian_splatting) F:\gaussian-splatting>

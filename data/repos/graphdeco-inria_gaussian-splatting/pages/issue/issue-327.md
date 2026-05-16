---
title: >-
  Recurring Error when trying to train largish datasets - ValueError: too many
  values to unpack (expected 2)
type: issue
slug: issue-327
createdAt: '2023-10-17T08:33:45Z'
number: 327
state: closed
labels: []
author: Fanie-Visagie
assignees: []
comments: 3
created_at: '2023-10-17T08:33:45Z'
closed_at: '2023-10-19T01:49:26Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/327'
---
# Recurring Error when trying to train largish datasets - ValueError: too many values to unpack (expected 2)

**State**: closed | **Labels**: none
**Author**: Fanie-Visagie | **Comments**: 3

Good day...

So tired of seeing this error...Anyone have any idea what may be wrong...clearly not smart enough to figure it out...

(gaussian_splatting) C:\Users\perso\gaussian-splatting>python train.py -s data/burner
Optimizing
Output folder: ./output/05a2c4e2-1 [17/10 16:19:36]
Reading camera 212/212 [17/10 16:19:37]
Loading Training Cameras [17/10 16:19:37]
[ INFO ] Encountered quite large input images (>1.6K pixels width), rescaling to 1.6K.
 If this is not desired, please explicitly specify '--resolution/-r' as 1 [17/10 16:19:37]
Loading Test Cameras [17/10 16:22:07]
Number of points at initialisation :  181257 [17/10 16:22:07]
Training progress:   0%|                                                                                                         | 0/30000 [00:00<?, ?it/s]Traceback (most recent call last):
  File "train.py", line 216, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 83, in training
    render_pkg = render(viewpoint_cam, gaussians, pipe, background)
  File "C:\Users\perso\gaussian-splatting\gaussian_renderer\__init__.py", line 93, in render
    cov3D_precomp = cov3D_precomp)
ValueError: too many values to unpack (expected 2)
Training progress:   0%|

Using the standard workflow that works EVERYTIME, until it does not >_<

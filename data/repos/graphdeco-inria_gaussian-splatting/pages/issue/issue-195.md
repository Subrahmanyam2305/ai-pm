---
title: 'AssertionError: Could not recognize scene type!'
type: issue
slug: issue-195
createdAt: '2023-09-13T04:05:50Z'
number: 195
state: closed
labels: []
author: sunhoro
assignees: []
comments: 14
created_at: '2023-09-13T04:05:50Z'
closed_at: '2023-10-21T14:04:54Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/195'
---
# AssertionError: Could not recognize scene type!

**State**: closed | **Labels**: none
**Author**: sunhoro | **Comments**: 14

Any help is appreciated.
Prior to this, the next code worked fine:
(gaussian_splatting) C:\Users\Administrator\gaussian-splatting>Python convert.py -s C:\Users\Administrator\gaussian-splatting\data/max2002_nerfactohudge --skip_matching --resize

============================================================================

(gaussian_splatting) C:\Users\Administrator\gaussian-splatting>python train.py -s :\Users\Administrator\gaussian-splatting\data/max2002_nerfactohudge
Optimizing
Output folder: ./output/eef7a850-5 [13/09 03:58:53]
Tensorboard not available: not logging progress [13/09 03:58:53]
Traceback (most recent call last):
  File "train.py", line 216, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 35, in training
    scene = Scene(dataset, gaussians)
  File "C:\Users\Administrator\gaussian-splatting\scene\__init__.py", line 49, in __init__
    assert False, "Could not recognize scene type!"
AssertionError: Could not recognize scene type!

(gaussian_splatting) C:\Users\Administrator\gaussian-splatting>chat

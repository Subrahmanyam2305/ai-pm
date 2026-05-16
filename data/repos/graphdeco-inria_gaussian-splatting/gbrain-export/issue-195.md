---
title: 'AssertionError: Could not recognize scene type!'
type: issue
tags:
  - issue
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

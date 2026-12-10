---
title: 'TypeError: list indices must be integers or slices, not str'
type: issue
slug: issue-703
createdAt: '2023-04-19T05:49:05Z'
number: 703
state: open
labels: []
author: PhdShi
assignees: []
comments: 1
created_at: '2023-04-19T05:49:05Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/703'
---
# TypeError: list indices must be integers or slices, not str

**State**: open | **Labels**: none
**Author**: PhdShi | **Comments**: 1

An error occurred when I run ```python scripts/txt2img.py --prompt "a photograph of an astronaut riding a horse" --plms``` according to the ReadMe.md. The following is the detailed information:
```
Global seed set to 42
Loading model from models/ldm/stable-diffusion-v1/sd-v1-4.ckpt
Global Step: 470000
LatentDiffusion: Running in eps-prediction mode
DiffusionWrapper has 866.90 M params.
making attention of type 'vanilla' with 512 in_channels
Working with z of shape (1, 4, 32, 32) = 4096 dimensions.
making attention of type 'vanilla' with 512 in_channels
Creating invisible watermark encoder (see https://github.com/ShieldMnt/invisible-watermark)...
data:   0%|                                                                                                      | 0/1 [00:00<?, ?it/s]
Sampling:   0%|                                                                                                  | 0/2 [00:00<?, ?it/s]
Traceback (most recent call last):
  File "scripts/txt2img.py", line 352, in <module>
    main()
  File "scripts/txt2img.py", line 298, in main
    uc = model.get_learned_conditioning(batch_size * [""])
  File "/*****/stable-diffusion/ldm/models/diffusion/ddpm.py", line 567, in get_learned_conditioning
    c = self.cond_stage_model(c)
  File "/usr/local/lib/python3.8/dist-packages/torch/nn/modules/module.py", line 1501, in _call_impl
    return forward_call(*args, **kwargs)
  File "/*****/stable-diffusion/ldm/modules/encoders/modules.py", line 32, in forward
    c = batch[key]
TypeError: list indices must be integers or slices, not str
```
I don't know how to fix it. Thx for any advice! 

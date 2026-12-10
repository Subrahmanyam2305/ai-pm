---
title: 'RuntimeError: index 5 is out of bounds for dimension 0 with size 5'
type: issue
slug: issue-200
createdAt: '2022-09-06T13:23:19Z'
number: 200
state: open
labels: []
author: kingofprank
assignees: []
comments: 0
created_at: '2022-09-06T13:23:19Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/200'
---
# RuntimeError: index 5 is out of bounds for dimension 0 with size 5

**State**: open | **Labels**: none
**Author**: kingofprank | **Comments**: 0

When I use the img2img.py, I set the strength as 1.0, but I face `RuntimeError: CUDA error: device-side assert triggered` problem. For locating the problem, I try to run code on cpu and I got a problem in line 225 of ddim.py from "decode" function. I set the steps as 5.

`Traceback (most recent call last):
  File "scripts/img2img_recons.py", line 310, in <module>
    main()
  File "scripts/img2img_recons.py", line 270, in main
    z_enc_stochastic = sampler.stochastic_encode(init_latent, torch.tensor([t_enc]*batch_size).to(device))
  File "/XXX/XXX/miniconda3/envs/stable-diffusion/lib/python3.8/site-packages/torch/autograd/grad_mode.py", line 27, in decorate_context
    return func(*args, **kwargs)
  File "/XXX/XXX/Workspace/diffusion-models/stable-diffusion/ldm/models/diffusion/ddim.py", line 225, in stochastic_encode
    return (extract_into_tensor(sqrt_alphas_cumprod, t, x0.shape) * x0 +
  File "/XXX/XXX/Workspace/diffusion-models/stable-diffusion/ldm/modules/diffusionmodules/util.py", line 104, in extract_into_tensor
    
RuntimeError: index 5 is out of bounds for dimension 0 with size 5`

It seems that the timestep array contains only 5 elements, but the index of t is 5. Could you provide some solution to fix that?

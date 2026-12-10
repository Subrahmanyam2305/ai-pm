---
title: >-
  RuntimeError: Sizes of tensors must match except in dimension 1. Expected size
  26 but got size 25 for tensor number 1 in the list.
type: issue
slug: issue-270
createdAt: '2022-09-13T14:40:33Z'
number: 270
state: closed
labels: []
author: j2l
assignees: []
comments: 3
created_at: '2022-09-13T14:40:33Z'
closed_at: '2022-09-14T07:26:33Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/270'
---
# RuntimeError: Sizes of tensors must match except in dimension 1. Expected size 26 but got size 25 for tensor number 1 in the list.

**State**: closed | **Labels**: none
**Author**: j2l | **Comments**: 3

txt2img works as expected but img2img doesn't
`python3 scripts/img2img.py --prompt "A fantasy landscape, trending on artstation" --init-img ./sketch-mountains-input.jpg --strength 0.8`
throws multiple messages and in the end:
```
...
- This IS expected if you are initializing CLIPTextModel from the checkpoint of a model trained on another task or with another architecture (e.g. initializing a BertForSequenceClassification model from a BertForPreTraining model).
- This IS NOT expected if you are initializing CLIPTextModel from the checkpoint of a model that you expect to be exactly identical (initializing a BertForSequenceClassification model from a BertForSequenceClassification model).
loaded input image of size (800, 400) from ./sketch-mountains-input.jpg
scripts/img2img.py:54: DeprecationWarning: LANCZOS is deprecated and will be removed in Pillow 10 (2023-07-01). Use Resampling.LANCZOS instead.
  image = image.resize((w, h), resample=PIL.Image.LANCZOS)
target t_enc is 40 steps
Sampling:   0%|                                                                                                      | 0/1 [00:00<?, ?it/sRunning DDIM Sampling with 40 timesteps                                                                               | 0/1 [00:00<?, ?it/s]
Decoding image:   0%|                                                                                               | 0/40 [00:00<?, ?it/s]
data:   0%|                                                                                                          | 0/1 [00:00<?, ?it/s]
Sampling:   0%|                                                                                                      | 0/1 [00:00<?, ?it/s]
Traceback (most recent call last):
  File "scripts/img2img.py", line 294, in <module>
    main()
  File "scripts/img2img.py", line 262, in main
    samples = sampler.decode(z_enc, c, t_enc, unconditional_guidance_scale=opt.scale,
  File "/home/pm/miniconda3/envs/ldm/lib/python3.8/site-packages/torch/autograd/grad_mode.py", line 27, in decorate_context
    return func(*args, **kwargs)
  File "/home/pm/Documents/github/stable-diffusion-main/ldm/models/diffusion/ddim.py", line 238, in decode
    x_dec, _ = self.p_sample_ddim(x_dec, cond, ts, index=index, use_original_steps=use_original_steps,
  File "/home/pm/miniconda3/envs/ldm/lib/python3.8/site-packages/torch/autograd/grad_mode.py", line 27, in decorate_context
    return func(*args, **kwargs)
  File "/home/pm/Documents/github/stable-diffusion-main/ldm/models/diffusion/ddim.py", line 177, in p_sample_ddim
    e_t_uncond, e_t = self.model.apply_model(x_in, t_in, c_in).chunk(2)
  File "/home/pm/Documents/github/stable-diffusion-main/ldm/models/diffusion/ddpm.py", line 987, in apply_model
    x_recon = self.model(x_noisy, t, **cond)
  File "/home/pm/miniconda3/envs/ldm/lib/python3.8/site-packages/torch/nn/modules/module.py", line 1110, in _call_impl
    return forward_call(*input, **kwargs)
  File "/home/pm/Documents/github/stable-diffusion-main/ldm/models/diffusion/ddpm.py", line 1410, in forward
    out = self.diffusion_model(x, t, context=cc)
  File "/home/pm/miniconda3/envs/ldm/lib/python3.8/site-packages/torch/nn/modules/module.py", line 1110, in _call_impl
    return forward_call(*input, **kwargs)
  File "/home/pm/Documents/github/stable-diffusion-main/ldm/modules/diffusionmodules/openaimodel.py", line 736, in forward
    h = th.cat([h, hs.pop()], dim=1)
RuntimeError: Sizes of tensors must match except in dimension 1. Expected size 26 but got size 25 for tensor number 1 in the list.
```

Any idea what I could do?
It's running on Ubuntu 22.04 with a RTX3060 (12GB VRAM).

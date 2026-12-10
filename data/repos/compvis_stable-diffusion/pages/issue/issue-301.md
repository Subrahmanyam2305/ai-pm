---
title: >-
  RuntimeError: Sizes of tensors must match except in dimension 1. Expected size
  16 but got size 15 for tensor number 1 in the list.
type: issue
slug: issue-301
createdAt: '2022-09-19T18:12:16Z'
number: 301
state: open
labels: []
author: zesameri
assignees: []
comments: 10
created_at: '2022-09-19T18:12:16Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/301'
---
# RuntimeError: Sizes of tensors must match except in dimension 1. Expected size 16 but got size 15 for tensor number 1 in the list.

**State**: open | **Labels**: none
**Author**: zesameri | **Comments**: 10

(my code) 
samples = sampler.decode(z_enc, c, t_enc, unconditional_guidance_scale=opt.scale)
stack trace w/o pytorch forward and grad calls
File "/home/model-server/stable-diffusion/ldm/models/diffusion/ddim.py", line 238, in decode
    x_dec, _ = self.p_sample_ddim(x_dec, cond, ts, index=index, use_original_steps=use_original_steps)
File "/home/model-server/stable-diffusion/ldm/models/diffusion/ddim.py", line 177, in p_sample_ddim
    e_t_uncond, e_t = self.model.apply_model(x_in, t_in, c_in).chunk(2)
File "/home/model-server/stable-diffusion/ldm/models/diffusion/ddpm.py", line 987, in apply_model
    x_recon = self.model(x_noisy, t, **cond)
File "/home/model-server/stable-diffusion/ldm/models/diffusion/ddpm.py", line 1410, in forward
    out = self.diffusion_model(x, t, context=cc)
File "/home/model-server/stable-diffusion/ldm/modules/diffusionmodules/openaimodel.py", line 736, in forward
    h = th.cat([h, hs.pop()], dim=1)
RuntimeError: Sizes of tensors must match except in dimension 1. Expected size 16 but got size 15 for tensor number 1 in the list.


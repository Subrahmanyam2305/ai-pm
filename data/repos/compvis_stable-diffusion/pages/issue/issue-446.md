---
title: shape on sampler.sample
type: issue
slug: issue-446
createdAt: '2022-10-31T06:35:35Z'
number: 446
state: open
labels: []
author: exx8
assignees: []
comments: 0
created_at: '2022-10-31T06:35:35Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/446'
---
# shape on sampler.sample

**State**: open | **Labels**: none
**Author**: exx8 | **Comments**: 0

Hi,
I see the shape parameter on the sampler:
```
sampler.sample(S=opt.ddim_steps,
                                                         conditioning=c,
                                                         batch_size=opt.n_samples,
                                                         shape=shape,
                                                         verbose=False,
                                                         unconditional_guidance_scale=opt.scale,
                                                         unconditional_conditioning=uc,
                                                         eta=opt.ddim_eta,
                                                         x_T=start_code)
```
My question is what is its meaning, as it is not the shape of the picture.
Thanks

---
title: stochastic_encode
type: issue
slug: issue-465
createdAt: '2022-11-08T06:08:08Z'
number: 465
state: open
labels: []
author: cloor
assignees: []
comments: 1
created_at: '2022-11-08T06:08:08Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/465'
---
# stochastic_encode

**State**: open | **Labels**: none
**Author**: cloor | **Comments**: 1

In ddim.py

    def stochastic_encode(self, x0, t, use_original_steps=False, noise=None):
            # fast, but does not allow for exact reconstruction
            # t serves as an index to gather the correct alphas
            if use_original_steps:
                sqrt_alphas_cumprod = self.sqrt_alphas_cumprod
                sqrt_one_minus_alphas_cumprod = self.sqrt_one_minus_alphas_cumprod
            else:
                sqrt_alphas_cumprod = torch.sqrt(self.ddim_alphas)
                sqrt_one_minus_alphas_cumprod = self.ddim_sqrt_one_minus_alphas
    
            if noise is None:
                noise = torch.randn_like(x0)
            return (extract_into_tensor(sqrt_alphas_cumprod, t, x0.shape) * x0 +
                        extract_into_tensor(sqrt_one_minus_alphas_cumprod, t, x0.shape) * noise)
def stochastic_encode()
code says ' fast, but does not allow for exact reconstruction'
is there encoding code for exact reconstruction?
what is for exact reconstruction?

---
title: 'When the target is x0 or v, why is lvlb_weights in this form?'
type: issue
slug: issue-698
createdAt: '2023-04-16T11:21:17Z'
number: 698
state: open
labels: []
author: Arlo0321
assignees: []
comments: 0
created_at: '2023-04-16T11:21:17Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/698'
---
# When the target is x0 or v, why is lvlb_weights in this form?

**State**: open | **Labels**: none
**Author**: Arlo0321 | **Comments**: 0

  if self.parameterization == "eps":
      lvlb_weights = self.betas ** 2 / (
              2 * self.posterior_variance * to_torch(alphas) * (1 - self.alphas_cumprod))
  elif self.parameterization == "x0":
      lvlb_weights = 0.5 * np.sqrt(torch.Tensor(alphas_cumprod)) / (2. * 1 - torch.Tensor(alphas_cumprod)) # Confusing
  elif self.parameterization == "v":
      lvlb_weights = torch.ones_like(self.betas ** 2 / (
                2 * self.posterior_variance * to_torch(alphas) * (1 - self.alphas_cumprod)))
   
I did not find such an implementation method in the original DDPM or PROGRESSIVE DISTILLATION. Can you explain it？

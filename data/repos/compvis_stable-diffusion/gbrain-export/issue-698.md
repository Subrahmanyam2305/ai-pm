---
title: 'When the target is x0 or v, why is lvlb_weights in this form?'
type: issue
tags:
  - issue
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

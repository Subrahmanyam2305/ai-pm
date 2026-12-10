---
title: Question about the KL divergence loss
type: issue
slug: issue-849
createdAt: '2024-05-08T14:06:31Z'
number: 849
state: open
labels: []
author: marctimjen
assignees: []
comments: 2
created_at: '2024-05-08T14:06:31Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/849'
---
# Question about the KL divergence loss

**State**: open | **Labels**: none
**Author**: marctimjen | **Comments**: 2

Hello

I hope someone can help me understand why the KL is calculated as:
0.5 * torch.sum(torch.pow(self.mean, 2) + self.var - 1.0 - self.logvar, dim=[1, 2, 3])

In the DiagonalGaussianDistribution listed here:
https://github.com/CompVis/stable-diffusion/blob/21f890f9da3cfbeaba8e2ac3c425ee9e998d5229/ldm/modules/distributions/distributions.py#L44

I am asking, because most loss functions for the VAE I can find use (-1 times this calculations) like this: 0.5 * torch.sum(-torch.pow(self.mean, 2) - self.var + 1.0 + self.logvar, dim=[1, 2, 3])

And I cannot see that we multiply by -1 in the contperceptual loss for instance: 

https://github.com/CompVis/stable-diffusion/blob/21f890f9da3cfbeaba8e2ac3c425ee9e998d5229/ldm/modules/losses/contperceptual.py#L83C57-L83C65

Thank you very much in advance :)

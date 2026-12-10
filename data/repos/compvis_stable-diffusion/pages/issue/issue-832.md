---
title: where is the classifier free guidance code
type: issue
slug: issue-832
createdAt: '2024-02-14T17:58:27Z'
number: 832
state: open
labels: []
author: subhashnerella
assignees: []
comments: 1
created_at: '2024-02-14T17:58:27Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/832'
---
# where is the classifier free guidance code

**State**: open | **Labels**: none
**Author**: subhashnerella | **Comments**: 1

In the read-me file its mentioned
**sd-v1-4.ckpt: Resumed from sd-v1-2.ckpt. 225k steps at resolution 512x512 on "laion-aesthetics v2 5+" and 10% dropping of the text-conditioning to improve [classifier-free guidance sampling](https://arxiv.org/abs/2207.12598).**

Where is the code for dropping text-conditioning 10% of the time? I am not able to find it.

ddpm.py from line 1012 does not use unconditioned inference. 

```
 def p_losses(self, x_start, cond, t, noise=None):
        noise = default(noise, lambda: torch.randn_like(x_start))
        x_noisy = self.q_sample(x_start=x_start, t=t, noise=noise)
        model_output = self.apply_model(x_noisy, t, cond)

        loss_dict = {}
        prefix = 'train' if self.training else 'val'

        if self.parameterization == "x0":
            target = x_start
        elif self.parameterization == "eps":
            target = noise
        else:
            raise NotImplementedError()

        loss_simple = self.get_loss(model_output, target, mean=False).mean([1, 2, 3])
        loss_dict.update({f'{prefix}/loss_simple': loss_simple.mean()})
```



---
title: Multi-GPU sampling with DataParallel
type: issue
slug: issue-14
createdAt: '2022-08-14T07:05:57Z'
number: 14
state: closed
labels: []
author: ajayjain
assignees: []
comments: 1
created_at: '2022-08-14T07:05:57Z'
closed_at: '2022-08-14T16:59:13Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/14'
---
# Multi-GPU sampling with DataParallel

**State**: closed | **Labels**: none
**Author**: ajayjain | **Comments**: 1

Have you tried wrapping the model in DataParallel to accelerate sampling? I'm not getting good samples after adding DataParallel inside of DiffusionWapper, here https://github.com/CompVis/stable-diffusion/blob/main/ldm/models/diffusion/ddpm.py#L1398:

```
class DiffusionWrapper(pl.LightningModule):
    def __init__(self, diff_model_config, conditioning_key):
        super().__init__()
        model = instantiate_from_config(diff_model_config).half()
        self.diffusion_model = nn.DataParallel(model).half()
        self.conditioning_key = conditioning_key
        assert self.conditioning_key in [None, 'concat', 'crossattn', 'hybrid', 'adm']

    def forward(self, x, t, c_concat: list = None, c_crossattn: list = None):
        x_half = x.half()
        t_half = t.half()
        ...
        elif self.conditioning_key == 'crossattn':
            cc = torch.cat(c_crossattn, 1).half()
            out = self.diffusion_model(x_half, t_half, context=cc)
        ...
        return out
```

Sampling in fp16 doesn't seem to be the problem.

Samples without DataParallel, in half-precision:
![00051](https://user-images.githubusercontent.com/921393/184526127-7966330f-3672-4d41-8488-a4b303e548fd.png)

Samples with DataParallel, in half-precision:
![00054](https://user-images.githubusercontent.com/921393/184526131-75cf9424-7944-4c23-9352-084cbec4eb49.png)

Both are run on a single GPU. Thanks!

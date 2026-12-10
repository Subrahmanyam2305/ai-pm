---
title: one missing key in first stage ckpt
type: issue
slug: issue-284
createdAt: '2022-09-15T18:40:15Z'
number: 284
state: closed
labels: []
author: mhh0318
assignees: []
comments: 1
created_at: '2022-09-15T18:40:15Z'
closed_at: '2022-09-15T19:33:25Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/284'
---
# one missing key in first stage ckpt

**State**: closed | **Labels**: none
**Author**: mhh0318 | **Comments**: 1

Hi, 

May I have the ckpt of the first stage(f4 dVAE) as the amazing released model do not have the weight for the quantize embedding.

the key name in ckpt dict is: `first_stage_model.quantize.embedding.weight`

I know the LDM itself don't need this weight for the diffusion phase, but I'd explore the power for the novel dVAE model.

![image](https://user-images.githubusercontent.com/42776955/190483844-d4d94fa3-4831-4feb-8719-361b677f30ea.png)

Best,
Michael.

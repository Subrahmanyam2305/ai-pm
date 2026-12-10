---
title: config for training
type: issue
slug: issue-423
createdAt: '2022-10-24T20:41:13Z'
number: 423
state: closed
labels: []
author: ssusie
assignees: []
comments: 3
created_at: '2022-10-24T20:41:13Z'
closed_at: '2022-10-25T03:42:33Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/423'
---
# config for training

**State**: closed | **Labels**: none
**Author**: ssusie | **Comments**: 3

Can someone point me to a working config for training and how to run it properly?

There is no config to train the stable diffusion model. I experimented with other latent diffusion configs and tried to run  training
``` 
 python3 main.py --train --base configs/latent-diffusion/lsun_bedrooms-ldm-vq-4.yaml
```
but got the error like https://github.com/CompVis/stable-diffusion/issues/416#issue-1419696247.

I tried other configs as well but none of them seems to be working. 

When I tried 
```
python3 main.py --train --base configs/latent-diffusion/lsun_churches-ldm-kl-8.yaml
```
I get error `FileNotFoundError: [Errno 2] No such file or directory: 'models/first_stage_models/kl-f8/config.ckpt'`. Where do I get the ckpt file for that model?

Please help.
Thanks.

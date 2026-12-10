---
title: Autoencoder training details
type: issue
slug: issue-409
createdAt: '2022-10-20T10:56:24Z'
number: 409
state: open
labels: []
author: gombru
assignees: []
comments: 2
created_at: '2022-10-20T10:56:24Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/409'
---
# Autoencoder training details

**State**: open | **Labels**: none
**Author**: gombru | **Comments**: 2

In the paper not many details are given regarding the autoencoder training fot txt-to-image, and those would be very helpful! Can we get some answers?

- Which dataset the autoencoder is trained on? In [here](https://github.com/CompVis/stable-diffusion/blob/69ae4b35e0a0f6ee1af8bb9a5d0016ccb27e36dc/models/first_stage_models/kl-f8/config.yaml#L34) it seems it's trained in OpenImages, is that correct? Wouldn't it benefit from more data?
- How costly is it to train the autoencoder? GPU days?
- Model fine-tunning: Any info/thoughts on how important is to fine-tune also the autoencoder when fine-tuning the LDM for i.e. another domain?

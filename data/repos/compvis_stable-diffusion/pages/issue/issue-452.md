---
title: Has anyone succeeded in training from scratch?
type: issue
slug: issue-452
createdAt: '2022-11-02T17:10:54Z'
number: 452
state: closed
labels: []
author: caffeinism
assignees: []
comments: 3
created_at: '2022-11-02T17:10:54Z'
closed_at: '2022-11-06T17:01:49Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/452'
---
# Has anyone succeeded in training from scratch?

**State**: closed | **Labels**: none
**Author**: caffeinism | **Comments**: 3

I've been trying to reproduce the Imagenet model (FID:3.6) shown in the paper for the past few days. But I ran into some problems while looking through the code.

1. Is Classifier-Free Guidance work in training process?

Implementations of DDIM and PLMS have implementations for CFG. However, in the training process, the process of entering null (idx 1000 in the case of imagenet) with a probability of p_uncond does not seem to exist in the code.

2. The autoencoder learning config is not clear.

In particular, some models in the paper are trained through VQ. But the learning codes are not integrated. I extracted the weight of imagenet-vq-4 by referring to the colab script and modified the cin-v2 specification slightly to proceed with learning. But this also doesn't work.

I'm curious at this point. Has anyone succeeded in training from Scratch? Any tips for training?

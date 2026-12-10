---
title: >-
  Gradient Vanish when I import load_model_from_config function from
  scripts.txt2img
type: issue
slug: issue-804
createdAt: '2023-10-25T07:47:15Z'
number: 804
state: open
labels: []
author: jin-qq
assignees: []
comments: 1
created_at: '2023-10-25T07:47:15Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/804'
---
# Gradient Vanish when I import load_model_from_config function from scripts.txt2img

**State**: open | **Labels**: none
**Author**: jin-qq | **Comments**: 1

When I tried to finetune stable-diffusion, I import the load_model_from_config from scripts.txt2img, I found that gradient value equal to None even if require grad==True. When I import load_model_from_config, I create a MLP network (only one nn.Linear layer), this network do not have gradient as well. However, if I do not import load_model_from_config or any function from scripts.txt2img, MLP network have grandient and can be trained.

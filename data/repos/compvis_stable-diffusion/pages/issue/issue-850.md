---
title: 'UserWarning: 1Torch was not compiled with flash attention.'
type: issue
slug: issue-850
createdAt: '2024-05-10T02:40:53Z'
number: 850
state: closed
labels: []
author: stromyu520
assignees: []
comments: 2
created_at: '2024-05-10T02:40:53Z'
closed_at: '2024-11-19T04:09:47Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/850'
---
# UserWarning: 1Torch was not compiled with flash attention.

**State**: closed | **Labels**: none
**Author**: stromyu520 | **Comments**: 2

Loading pipeline components...: 100%|██████████| 7/7 [00:02<00:00,  2.48it/s]
  0%|          | 0/50 [00:00<?, ?it/s]D:\ProgramData\envs\pytorch\Lib\site-packages\diffusers\models\attention_processor.py:1279: UserWarning: 1Torch was not compiled with flash attention. (Triggered internally at C:\cb\pytorch_1000000000000\work\aten\src\ATen\native\transformers\cuda\sdp_utils.cpp:455.)
  hidden_states = F.scaled_dot_product_attention(
100%|██████████| 50/50 [00:05<00:00,  8.44it/s]

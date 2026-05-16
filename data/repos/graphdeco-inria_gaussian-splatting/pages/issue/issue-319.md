---
title: 'Stuck Train images  in RTX 4090 '
type: issue
slug: issue-319
createdAt: '2023-10-13T23:40:43Z'
number: 319
state: closed
labels: []
author: MarcosEngesult
assignees: []
comments: 1
created_at: '2023-10-13T23:40:43Z'
closed_at: '2023-10-21T14:20:04Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/319'
---
# Stuck Train images  in RTX 4090 

**State**: closed | **Labels**: none
**Author**: MarcosEngesult | **Comments**: 1

after the comand python train.py -s

(gaussian_splatting) C:\Users\marcos.costa\gaussian-splatting>python train.py -s data/gerdau -r 1
Optimizing
C:\Users\marcos.costa\AppData\Local\anaconda3\envs\gaussian_splatting\lib\site-packages\torch\cuda\__init__.py:106: UserWarning:
NVIDIA GeForce RTX 4090 with CUDA capability sm_89 is not compatible with the current PyTorch installation.
The current PyTorch install supports CUDA capabilities sm_37 sm_50 sm_60 sm_61 sm_70 sm_75 compute_37.
If you want to use the NVIDIA GeForce RTX 4090 GPU with PyTorch, please check the instructions at https://pytorch.org/get-started/locally/

  warnings.warn(incompatible_device_warn.format(device_name, capability, " ".join(arch_list), device_name))
Output folder: ./output/8f6b6f3b-8 [13/10 20:33:05]
Tensorboard not available: not logging progress [13/10 20:33:05]
Reading camera 149/149 [13/10 20:33:06]
Loading Training Cameras [13/10 20:33:06]


and nothing happen after that.

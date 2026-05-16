---
title: No module named 'diff_gaussian_rasterization'
type: issue
slug: issue-444
createdAt: '2023-11-08T13:15:12Z'
number: 444
state: closed
labels: []
author: Aniruddhqp
assignees: []
comments: 13
created_at: '2023-11-08T13:15:12Z'
closed_at: '2024-02-10T00:14:34Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/444'
---
# No module named 'diff_gaussian_rasterization'

**State**: closed | **Labels**: none
**Author**: Aniruddhqp | **Comments**: 13

I'm getting the following error, can anyone help beyond this point

(gaussian_splatting) C:\Windows\System32\gaussian-splatting>python train.py -s data/MetalContainer
Traceback (most recent call last):
File "train.py", line 16, in
from gaussian_renderer import render, network_gui
File "C:\Windows\System32\gaussian-splatting\gaussian_renderer_init_.py", line 14, in
from diff_gaussian_rasterization import GaussianRasterizationSettings, GaussianRasterizer
ModuleNotFoundError: No module named 'diff_gaussian_rasterization'

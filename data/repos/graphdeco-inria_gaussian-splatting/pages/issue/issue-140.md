---
title: >-
  python train.py -s ModuleNotFoundError: No module named
  'diff_gaussian_rasterization'
type: issue
slug: issue-140
createdAt: '2023-08-29T02:04:53Z'
number: 140
state: open
labels: []
author: manuvision
assignees: []
comments: 14
created_at: '2023-08-29T02:04:53Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/140'
---
# python train.py -s ModuleNotFoundError: No module named 'diff_gaussian_rasterization'

**State**: open | **Labels**: none
**Author**: manuvision | **Comments**: 14

I do see the diff_gaussian_rasterization folder in my submodules folder, but when trying to train my images, I get that error

(gaussian_splatting) C:\Users\username\gaussian-splatting>python train.py -s data/folder
Traceback (most recent call last):
File "train.py", line 16, in
from gaussian_renderer import render, network_gui
File "C:\Users\username\gaussian-splatting\gaussian_renderer_init_.py", line 14, in
from diff_gaussian_rasterization import GaussianRasterizationSettings, GaussianRasterizer
ModuleNotFoundError: No module named 'diff_gaussian_rasterization'

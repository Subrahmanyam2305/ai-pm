---
title: Colab notebook no longer working
type: issue
slug: issue-554
createdAt: '2023-12-15T09:21:43Z'
number: 554
state: open
labels: []
author: fasteinke
assignees: []
comments: 4
created_at: '2023-12-15T09:21:43Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/554'
---
# Colab notebook no longer working

**State**: open | **Labels**: none
**Author**: fasteinke | **Comments**: 4

Have raised this with camenduru, but will note it here as well ... as of just today, the train.py module fails, with this error:

Traceback (most recent call last):
File "/content/gaussian-splatting/train.py", line 16, in
from gaussian_renderer import render, network_gui
File "/content/gaussian-splatting/gaussian_renderer/init.py", line 14, in
from diff_gaussian_rasterization import GaussianRasterizationSettings, GaussianRasterizer
File "/usr/local/lib/python3.10/dist-packages/diff_gaussian_rasterization/init.py", line 15, in
from . import _C
ImportError: libcudart.so.11.0: cannot open shared object file: No such file or directory

---
title: 'ImportError: DLL load failed while importing _C'
type: issue
slug: issue-701
createdAt: '2024-03-10T09:34:35Z'
number: 701
state: open
labels: []
author: shiwangyan
assignees: []
comments: 1
created_at: '2024-03-10T09:34:35Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/701'
---
# ImportError: DLL load failed while importing _C

**State**: open | **Labels**: none
**Author**: shiwangyan | **Comments**: 1

D:\3DGS\gaussian-splatting>python train.py -s data -m data/output
Traceback (most recent call last):
  File "D:\3DGS\gaussian-splatting\train.py", line 16, in <module>
    from gaussian_renderer import render, network_gui
  File "D:\3DGS\gaussian-splatting\gaussian_renderer\__init__.py", line 14, in <module>
    from diff_gaussian_rasterization import GaussianRasterizationSettings, GaussianRasterizer
  File "D:\anaconda3\lib\site-packages\diff_gaussian_rasterization\__init__.py", line 15, in <module>
    from . import _C
ImportError: DLL load failed while importing _C: The specified program cannot be found.

It was working fine previously, but suddenly this error occurred.


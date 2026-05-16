---
title: Problem bei train
type: issue
slug: issue-306
createdAt: '2023-10-10T13:09:20Z'
number: 306
state: open
labels: []
author: Schmidi321
assignees: []
comments: 3
created_at: '2023-10-10T13:09:20Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/306'
---
# Problem bei train

**State**: open | **Labels**: none
**Author**: Schmidi321 | **Comments**: 3

Microsoft Windows [Version 10.0.19045.3448]
(c) Microsoft Corporation. Alle Rechte vorbehalten.

C:\Users\Michael>cd gaussian-splatting

C:\Users\Michael\gaussian-splatting>conda activate gaussian_splatting

(gaussian_splatting) C:\Users\Michael\gaussian-splatting>python train.py -s data\meingarten
Traceback (most recent call last):
  File "train.py", line 16, in <module>
    from gaussian_renderer import render, network_gui
  File "C:\Users\Michael\gaussian-splatting\gaussian_renderer\__init__.py", line 14, in <module>
    from diff_gaussian_rasterization import GaussianRasterizationSettings, GaussianRasterizer
  File "C:\Users\Michael\anaconda3\envs\gaussian_splatting\lib\site-packages\diff_gaussian_rasterization\__idnit__.py", line 15, in <module>
    from . import _C
ImportError: DLL load failed: Die angegebene Prozedur wurde nicht gefunden.

(gaussian_splatting) C:\Users\Michael\gaussian-splatting>

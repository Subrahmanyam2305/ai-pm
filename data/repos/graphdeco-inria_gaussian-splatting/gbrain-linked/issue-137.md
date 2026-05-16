---
title: diff_gaussian_rasterization error
type: issue
tags:
  - issue
---
# diff_gaussian_rasterization error

**State**: closed | **Labels**: none
**Author**: shaysega | **Comments**: 13

I'm having trouble with the training process. The error says "ModuleNotFoundError: No module named 'diff_gaussian_rasterization'", but the module is present in gaussian-splatting\submodules\diff-gaussian-rasterization. Do you have any ideas on how to resolve this?

(gaussian_splatting) C:\Users\username\gaussian-splatting>python train.py -s data/home
Traceback (most recent call last):
  File "C:\Users\username\gaussian-splatting\train.py", line 16, in <module>
    from gaussian_renderer import render, network_gui
  File "C:\Users\username\gaussian-splatting\gaussian_renderer\__init__.py", line 14, in <module>
    from diff_gaussian_rasterization import GaussianRasterizationSettings, GaussianRasterizer
ModuleNotFoundError: No module named 'diff_gaussian_rasterization'

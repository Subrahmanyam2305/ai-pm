---
title: '[Problem]: DLL load failed while importing _dlib_pybind11'
type: issue
slug: issue-774
createdAt: '2023-07-31T13:16:38Z'
number: 774
state: open
labels: []
author: ichelp
assignees: []
comments: 0
created_at: '2023-07-31T13:16:38Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/774'
---
# [Problem]: DLL load failed while importing _dlib_pybind11

**State**: open | **Labels**: none
**Author**: ichelp | **Comments**: 0

python .\scripts\txt2img.py --prompt "a photograph of an astronaut riding a horse" --plms --ckpt models/sd-v2-768-ema.ckpt --skip_grid --n_samples 1

OS: Windows 11
Nvidia RTX 2070
Memory: 32G RAM
Python: 3.8.5
Conda 23.7.2

Problem:
----------
C:\Users\plusg\AppData\Roaming\Python\Python310\site-packages\torchvision\io\image.py:13: UserWarning: Failed to load image Python extension: 'Could not find module 'C:\Users\plusg\AppData\Roaming\Python\Python310\site-packages\torchvision\image.pyd' (or one of its dependencies). Try using the full path with constructor syntax.'If you don't plan on using image functionality from `torchvision.io`, you can ignore this warning. Otherwise, there might be something wrong with your environment. Did you have `libjpeg` or `libpng` installed before building `torchvision` from source?
  warn(
Traceback (most recent call last):
  File "D:\www\Python\compvis-stable-diffusion\scripts\txt2img.py", line 17, in <module>
    from ldm.util import instantiate_from_config
  File "C:\Program Files\Python\Python310\lib\site-packages\ldm.py", line 3, in <module>
    import dlib
  File "C:\Users\plusg\AppData\Roaming\Python\Python310\site-packages\dlib\__init__.py", line 19, in <module>
    from _dlib_pybind11 import *
ImportError: DLL load failed while importing _dlib_pybind11: The specified module could not be found.

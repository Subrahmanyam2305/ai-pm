---
title: Conda Import Error
type: issue
slug: issue-700
createdAt: '2023-04-17T17:19:19Z'
number: 700
state: open
labels: []
author: Alexandros444
assignees: []
comments: 0
created_at: '2023-04-17T17:19:19Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/700'
---
# Conda Import Error

**State**: open | **Labels**: none
**Author**: Alexandros444 | **Comments**: 0

I tried setting up the Conda environment, with the command:
`conda env create -f environment.yaml`

content of environment.yaml up to date:
> ```
> name: ldm
> channels:
>   - pytorch
>   - defaults
> dependencies:
>   - python=3.8.5
>   - pip=20.3
>   - cudatoolkit=11.3
>   - pytorch=1.11.0
>   - torchvision=0.12.0
>   - numpy=1.19.2
>   - pip:
>     - albumentations==0.4.3
>     - diffusers
>     - opencv-python==4.1.2.30
>     - pudb==2019.2
>     - invisible-watermark
>     - imageio==2.9.0
>     - imageio-ffmpeg==0.4.2
>     - pytorch-lightning==1.4.2
>     - omegaconf==2.1.1
>     - test-tube>=0.7.5
>     - streamlit>=0.73.1
>     - einops==0.3.0
>     - torch-fidelity==0.3.0
>     - transformers==4.19.2
>     - torchmetrics==0.6.0
>     - kornia==0.6
>     - -e git+https://github.com/CompVis/taming-transformers.git@master#egg=taming-transformers
>     - -e git+https://github.com/openai/CLIP.git@main#egg=clip
>     - -e .
> ```

But if i try to run python in this environment, and import numpy, it throws this error:
```
(ldm) E:\Projekte\Stable diffusion\stable-diffusion>python
Python 3.8.5 (default, Sep  3 2020, 21:29:08) [MSC v.1916 64 bit (AMD64)] :: Anaconda, Inc. on win32
Type "help", "copyright", "credits" or "license" for more information.
>>> import numpy
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
  File "C:\Users\Alexandros\AppData\Roaming\Python\Python38\site-packages\numpy\__init__.py", line 138, in <module>
    from . import _distributor_init
  File "C:\Users\Alexandros\AppData\Roaming\Python\Python38\site-packages\numpy\_distributor_init.py", line 26, in <module>
    WinDLL(os.path.abspath(filename))
  File "C:\Users\Alexandros\.conda\envs\ldm\lib\ctypes\__init__.py", line 381, in __init__
    self._handle = _dlopen(self._name, mode)
OSError: [WinError 193] %1 is not a valid Win32 application
```

I am very confused, by this, and would be glad if someone could help me.
Thanks Alex

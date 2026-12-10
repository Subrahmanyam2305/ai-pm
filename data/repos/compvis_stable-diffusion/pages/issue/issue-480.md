---
title: ldm module throwing Python 2 print issue
type: issue
slug: issue-480
createdAt: '2022-11-14T09:12:38Z'
number: 480
state: closed
labels: []
author: GLKSA
assignees: []
comments: 3
created_at: '2022-11-14T09:12:38Z'
closed_at: '2022-11-15T22:17:56Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/480'
---
# ldm module throwing Python 2 print issue

**State**: closed | **Labels**: none
**Author**: GLKSA | **Comments**: 3

Cloned stable-diffusion into VS 2019 Community edition. Installed a virtual Python environment and manually loaded the dependencies using pip and conda.  (BTW VS2019  does not recognize environment.yaml and looks for environment.yml)

When I run txt2img.py I get the well-known "print" error from the Python2 => Python3 source code upgrade.

>>> import argparse, os, sys, glob
>>> import cv2
>>> import torch
>>> import numpy as np
>>> from omegaconf import OmegaConf
>>> from PIL import Image
>>> from tqdm import tqdm, trange
>>> from imwatermark import WatermarkEncoder
>>> from itertools import islice
>>> from einops import rearrange
>>> from torchvision.utils import make_grid
>>> import time
>>> from pytorch_lightning import seed_everything
>>> from torch import autocast
>>> from contextlib import contextmanager, nullcontext
>>> from ldm.util import instantiate_from_config
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
  File "C:\Users\glksp\.conda\envs\ldm2\lib\site-packages\ldm.py", line 20
    print self.face_rec_model_path0
          ^
SyntaxError: Missing parentheses in call to 'print'. Did you mean print(self.face_rec_model_path)?

Any help is appreciated. I realise there are no command line arguments when running this way, I assume txt2img.py uses the embedded defaults when running without args? Maybe no-one has run this module without args since before the upgrade?

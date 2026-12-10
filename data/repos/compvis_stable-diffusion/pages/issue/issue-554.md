---
title: error with python
type: issue
slug: issue-554
createdAt: '2022-12-28T10:47:29Z'
number: 554
state: open
labels: []
author: dianeming
assignees: []
comments: 1
created_at: '2022-12-28T10:47:29Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/554'
---
# error with python

**State**: open | **Labels**: none
**Author**: dianeming | **Comments**: 1

Hi,
I've got this error and I don't really know ho to solve this...
I can't find the same error in previous issues. Anyone have an idea ? Thanks !

FileNotFoundError                         Traceback (most recent call last)

[<ipython-input-7-191981527364>](https://localhost:8080/#) in <module>
     38 import py3d_tools as p3d
     39 
---> 40 from helpers import DepthModel, sampler_fn
     41 from k_diffusion.external import CompVisDenoiser
     42 from ldm.util import instantiate_from_config

4 frames

[/content/MiDaS/midas/backbones/next_vit.py](https://localhost:8080/#) in <module>
      6 from .utils import activations, forward_default, get_activation
      7 
----> 8 file = open("./externals/Next_ViT/classification/nextvit.py", "r")
      9 source_code = file.read().replace(" utils", " externals.Next_ViT.classification.utils")
     10 exec(source_code)

FileNotFoundError: [Errno 2] No such file or directory: './externals/Next_ViT/classification/nextvit.py'

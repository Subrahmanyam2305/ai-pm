---
title: 'ImportError: cannot import name ''SAFE_WEIGHTS_NAME'' from ''transformers.utils'''
type: issue
slug: issue-668
createdAt: '2023-03-19T04:39:04Z'
number: 668
state: closed
labels: []
author: wangyp33
assignees: []
comments: 2
created_at: '2023-03-19T04:39:04Z'
closed_at: '2023-03-21T05:50:59Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/668'
---
# ImportError: cannot import name 'SAFE_WEIGHTS_NAME' from 'transformers.utils'

**State**: closed | **Labels**: none
**Author**: wangyp33 | **Comments**: 2

Traceback (most recent call last):
  File "scripts/txt2img.py", line 22, in <module>
    from diffusers.pipelines.stable_diffusion.safety_checker import StableDiffusionSafetyChecker
  File "/share/home/softrh05/anaconda3/envs/ldm/lib/python3.8/site-packages/diffusers/__init__.py", line 27, in <module>
    from .pipelines import OnnxRuntimeModel
  File "/share/home/softrh05/anaconda3/envs/ldm/lib/python3.8/site-packages/diffusers/pipelines/__init__.py", line 18, in <module>
    from .dance_diffusion import DanceDiffusionPipeline
  File "/share/home/softrh05/anaconda3/envs/ldm/lib/python3.8/site-packages/diffusers/pipelines/dance_diffusion/__init__.py", line 1, in <module>
    from .pipeline_dance_diffusion import DanceDiffusionPipeline
  File "/share/home/softrh05/anaconda3/envs/ldm/lib/python3.8/site-packages/diffusers/pipelines/dance_diffusion/pipeline_dance_diffusion.py", line 21, in <module>
    from ..pipeline_utils import AudioPipelineOutput, DiffusionPipeline
  File "/share/home/softrh05/anaconda3/envs/ldm/lib/python3.8/site-packages/diffusers/pipelines/pipeline_utils.py", line 64, in <module>
    from transformers.utils import SAFE_WEIGHTS_NAME as TRANSFORMERS_SAFE_WEIGHTS_NAME
ImportError: cannot import name 'SAFE_WEIGHTS_NAME' from 'transformers.utils' (/share/home/softrh05/anaconda3/envs/ldm/lib/python3.8/site-packages/transformers/utils/__init__.py)


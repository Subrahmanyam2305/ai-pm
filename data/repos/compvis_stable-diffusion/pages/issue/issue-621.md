---
title: 'ImportError: cannot import name ''SAFE_WEIGHTS_NAME'' from ''transformers.utils'''
type: issue
slug: issue-621
createdAt: '2023-02-19T13:24:53Z'
number: 621
state: open
labels: []
author: Duality142857
assignees: []
comments: 7
created_at: '2023-02-19T13:24:53Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/621'
---
# ImportError: cannot import name 'SAFE_WEIGHTS_NAME' from 'transformers.utils'

**State**: open | **Labels**: none
**Author**: Duality142857 | **Comments**: 7

I did exactly following the guidelines, but when I run the script, following errors occur, any idea how to fix it? 
script: 
python scripts/txt2img.py --prompt "a photograph of an astronaut riding a horse" --plms 

error msg: 
Traceback (most recent call last):
  File "scripts/txt2img.py", line 22, in <module>
    from diffusers.pipelines.stable_diffusion.safety_checker import StableDiffusionSafetyChecker
  File "/home/liberttyy/anaconda3/envs/ldm/lib/python3.8/site-packages/diffusers/__init__.py", line 27, in <module>
    from .pipelines import OnnxRuntimeModel
  File "/home/liberttyy/anaconda3/envs/ldm/lib/python3.8/site-packages/diffusers/pipelines/__init__.py", line 18, in <module>
    from .dance_diffusion import DanceDiffusionPipeline
  File "/home/liberttyy/anaconda3/envs/ldm/lib/python3.8/site-packages/diffusers/pipelines/dance_diffusion/__init__.py", line 1, in <module>
    from .pipeline_dance_diffusion import DanceDiffusionPipeline
  File "/home/liberttyy/anaconda3/envs/ldm/lib/python3.8/site-packages/diffusers/pipelines/dance_diffusion/pipeline_dance_diffusion.py", line 21, in <module>
    from ..pipeline_utils import AudioPipelineOutput, DiffusionPipeline
  File "/home/liberttyy/anaconda3/envs/ldm/lib/python3.8/site-packages/diffusers/pipelines/pipeline_utils.py", line 63, in <module>
    from transformers.utils import SAFE_WEIGHTS_NAME as TRANSFORMERS_SAFE_WEIGHTS_NAME
ImportError: cannot import name 'SAFE_WEIGHTS_NAME' from 'transformers.utils' (/home/liberttyy/anaconda3/envs/ldm/lib/python3.8/site-packages/transformers/utils/__init__.py)


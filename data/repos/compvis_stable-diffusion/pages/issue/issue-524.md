---
title: >-
  at Stable Diffusion Pipe step, TypeError: getattr(): attribute name must be
  string
type: issue
slug: issue-524
createdAt: '2022-12-06T06:40:45Z'
number: 524
state: closed
labels: []
author: ash-hashtag
assignees: []
comments: 2
created_at: '2022-12-06T06:40:45Z'
closed_at: '2022-12-06T06:43:49Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/524'
---
# at Stable Diffusion Pipe step, TypeError: getattr(): attribute name must be string

**State**: closed | **Labels**: none
**Author**: ash-hashtag | **Comments**: 2


```
import torch
from diffusers import StableDiffusionPipeline

# make sure you're logged in with `huggingface-cli login`
pipe = StableDiffusionPipeline.from_pretrained("CompVis/stable-diffusion-v1-4", revision="fp16", torch_dtype=torch.float16)  
```

```
---------------------------------------------------------------------------
TypeError                                 Traceback (most recent call last)
[<ipython-input-8-9f35f56a3ca3>](https://localhost:8080/#) in <module>
      3 
      4 # make sure you're logged in with `huggingface-cli login`
----> 5 pipe = StableDiffusionPipeline.from_pretrained("CompVis/stable-diffusion-v1-4", revision="fp16", torch_dtype=torch.float16)

[/usr/local/lib/python3.8/dist-packages/diffusers/pipeline_utils.py](https://localhost:8080/#) in from_pretrained(cls, pretrained_model_name_or_path, **kwargs)
    453                         load_method_name = importable_classes[class_name][1]
    454 
--> 455                 load_method = getattr(class_obj, load_method_name)
    456 
    457                 loading_kwargs = {}

TypeError: getattr(): attribute name must be string
```

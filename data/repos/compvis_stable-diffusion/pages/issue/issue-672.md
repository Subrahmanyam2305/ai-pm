---
title: issue ruining this python code >phyton save_onnx.py
type: issue
slug: issue-672
createdAt: '2023-03-23T06:07:04Z'
number: 672
state: closed
labels: []
author: lefty55555
assignees: []
comments: 1
created_at: '2023-03-23T06:07:04Z'
closed_at: '2023-04-06T12:46:37Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/672'
---
# issue ruining this python code >phyton save_onnx.py

**State**: closed | **Labels**: none
**Author**: lefty55555 | **Comments**: 1

  File "C:\Users\carel\OneDrive\Desktop\PythoninOffice\stable_diffusion_amd\diffusers-dml\examples\inference\save_onnx.py", line 16, in <module>
    pipe = StableDiffusionPipeline.from_pretrained("CompVis/stable-diffusion-v1-4", scheduler=lms, use_auth_token=True)
  File "C:\Users\carel\OneDrive\Desktop\PythoninOffice\stable_diffusion_amd\diffusers-dml\src\diffusers\pipeline_utils.py", line 241, in from_pretrained
    load_method = getattr(class_obj, load_method_name)
AttributeError: type object 'PNDMScheduler' has no attribute 'from_pretrained'

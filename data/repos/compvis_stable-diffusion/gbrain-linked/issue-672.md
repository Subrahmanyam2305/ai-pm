---
title: issue ruining this python code >phyton save_onnx.py
type: issue
tags:
  - issue
---
# issue ruining this python code >phyton save_onnx.py

**State**: closed | **Labels**: none
**Author**: lefty55555 | **Comments**: 1

  File "C:\Users\carel\OneDrive\Desktop\PythoninOffice\stable_diffusion_amd\diffusers-dml\examples\inference\save_onnx.py", line 16, in <module>
    pipe = StableDiffusionPipeline.from_pretrained("CompVis/stable-diffusion-v1-4", scheduler=lms, use_auth_token=True)
  File "C:\Users\carel\OneDrive\Desktop\PythoninOffice\stable_diffusion_amd\diffusers-dml\src\diffusers\pipeline_utils.py", line 241, in from_pretrained
    load_method = getattr(class_obj, load_method_name)
AttributeError: type object 'PNDMScheduler' has no attribute 'from_pretrained'

---
title: >-
  Upscaler LDSR gives 'ldm.models.autoencoder' has no attribute
  'VQModelInterface' error
type: issue
slug: issue-510
createdAt: '2022-11-27T15:40:17Z'
number: 510
state: closed
labels: []
author: ebziw
assignees: []
comments: 4
created_at: '2022-11-27T15:40:17Z'
closed_at: '2022-11-27T15:56:03Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/510'
---
# Upscaler LDSR gives 'ldm.models.autoencoder' has no attribute 'VQModelInterface' error

**State**: closed | **Labels**: none
**Author**: ebziw | **Comments**: 4

Lastest code, image created with SD 2.0, F222.ckpt, 768x768. Select LDSR upscaler, error occurs:

To create a public link, set `share=True` in `launch()`.
Loading model from /home/liyong/stable-diffusion-webui/models/LDSR/model.ckpt
LatentDiffusion: Running in eps-prediction mode
DiffusionWrapper has 113.62 M params.
Keeping EMAs of 308.
Error completing request
Arguments: (0, 0, <PIL.Image.Image image mode=RGB size=768x768 at 0x7FB4211727F0>, None, '', '', True, 0, 0, 0, 4, 512, 512, True, 3, 0, 1, False) {}
Traceback (most recent call last):
  File "/home/liyong/stable-diffusion-webui/modules/ui.py", line 169, in f
    res = list(func(*args, **kwargs))
  File "/home/liyong/stable-diffusion-webui/webui.py", line 58, in f
    res = func(*args, **kwargs)
  File "/home/liyong/stable-diffusion-webui/modules/extras.py", line 189, in run_extras
    image, info = op(image, info)
  File "/home/liyong/stable-diffusion-webui/modules/extras.py", line 150, in run_upscalers_blend
    res = upscale(image, *upscale_args)
  File "/home/liyong/stable-diffusion-webui/modules/extras.py", line 118, in upscale
    res = upscaler.scaler.upscale(image, resize, upscaler.data_path)
  File "/home/liyong/stable-diffusion-webui/modules/upscaler.py", line 64, in upscale
    img = self.do_upscale(img, selected_model)
  File "/home/liyong/stable-diffusion-webui/modules/ldsr_model.py", line 54, in do_upscale
    return ldsr.super_resolution(img, ddim_steps, self.scale)
  File "/home/liyong/stable-diffusion-webui/modules/ldsr_model_arch.py", line 87, in super_resolution
    model = self.load_model_from_config(half_attention)
  File "/home/liyong/stable-diffusion-webui/modules/ldsr_model_arch.py", line 25, in load_model_from_config
    model = instantiate_from_config(config.model)
  File "/home/liyong/stable-diffusion-webui/repositories/stable-diffusion-stability-ai/ldm/util.py", line 79, in instantiate_from_config
    return get_obj_from_str(config["target"])(**config.get("params", dict()))
  File "/home/liyong/stable-diffusion-webui/repositories/stable-diffusion-stability-ai/ldm/models/diffusion/ddpm.py", line 562, in __init__
    self.instantiate_first_stage(first_stage_config)
  File "/home/liyong/stable-diffusion-webui/repositories/stable-diffusion-stability-ai/ldm/models/diffusion/ddpm.py", line 614, in instantiate_first_stage
    model = instantiate_from_config(config)
  File "/home/liyong/stable-diffusion-webui/repositories/stable-diffusion-stability-ai/ldm/util.py", line 79, in instantiate_from_config
    return get_obj_from_str(config["target"])(**config.get("params", dict()))
  File "/home/liyong/stable-diffusion-webui/repositories/stable-diffusion-stability-ai/ldm/util.py", line 87, in get_obj_from_str
    return getattr(importlib.import_module(module, package=None), cls)
AttributeError: module 'ldm.models.autoencoder' has no attribute 'VQModelInterface'


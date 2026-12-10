---
title: '(VectorQuantizer2) - [CLOSED]'
type: issue
slug: issue-84
createdAt: '2022-08-25T01:46:35Z'
number: 84
state: closed
labels: []
author: Malwarej
assignees: []
comments: 6
created_at: '2022-08-25T01:46:35Z'
closed_at: '2022-08-25T20:43:41Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/84'
---
# (VectorQuantizer2) - [CLOSED]

**State**: closed | **Labels**: none
**Author**: Malwarej | **Comments**: 6

Hello everyone, I start asking forgiveness for my English... I'm experiencing this problem when try to run the command for text2img, can anyone help me? I've been for 6 hours on this issue.
runs everything on a raspberry pi 4 with 8gb of ram and on a 64bit rasp system.

thanks ! 

Good night from italy (03:48 AM)

```
Traceback (most recent call last):
  File "/home/pi/aibot/stable-diffusion/scripts/txt2img.py", line 344, in <module>
    main()
  File "/home/pi/aibot/stable-diffusion/scripts/txt2img.py", line 240, in main
    model = load_model_from_config(config, f"{opt.ckpt}")
  File "/home/pi/aibot/stable-diffusion/scripts/txt2img.py", line 54, in load_model_from_config
    model = instantiate_from_config(config.model)
  File "/home/pi/aibot/stable-diffusion/ldm/util.py", line 85, in instantiate_from_config
    return get_obj_from_str(config["target"])(**config.get("params", dict()))
  File "/home/pi/aibot/stable-diffusion/ldm/util.py", line 93, in get_obj_from_str
    return getattr(importlib.import_module(module, package=None), cls)
  File "/home/pi/miniforge3/lib/python3.10/importlib/__init__.py", line 126, in import_module
    return _bootstrap._gcd_import(name[level:], package, level)
  File "<frozen importlib._bootstrap>", line 1050, in _gcd_import
  File "<frozen importlib._bootstrap>", line 1027, in _find_and_load
  File "<frozen importlib._bootstrap>", line 1006, in _find_and_load_unlocked
  File "<frozen importlib._bootstrap>", line 688, in _load_unlocked
  File "<frozen importlib._bootstrap_external>", line 883, in exec_module
  File "<frozen importlib._bootstrap>", line 241, in _call_with_frames_removed
  File "/home/pi/aibot/stable-diffusion/ldm/models/diffusion/ddpm.py", line 24, in <module>
    from ldm.models.autoencoder import VQModelInterface, IdentityFirstStage, AutoencoderKL
  File "/home/pi/aibot/stable-diffusion/ldm/models/autoencoder.py", line 6, in <module>
    from taming.modules.vqvae.quantize import VectorQuantizer2 as VectorQuantizer
ImportError: cannot import name 'VectorQuantizer2' from 'taming.modules.vqvae.quantize' (/home/pi/miniforge3/lib/python3.10/site-packages/taming/modules/vqvae/quantize.py)
```

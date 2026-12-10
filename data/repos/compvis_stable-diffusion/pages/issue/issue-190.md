---
title: >-
  AttributeError: module 'ldm.modules.encoders.modules' has no attribute
  'FrozenCLIPEmbedder'
type: issue
slug: issue-190
createdAt: '2022-09-05T06:07:06Z'
number: 190
state: open
labels: []
author: sike2017
assignees: []
comments: 10
created_at: '2022-09-05T06:07:06Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/190'
---
# AttributeError: module 'ldm.modules.encoders.modules' has no attribute 'FrozenCLIPEmbedder'

**State**: open | **Labels**: none
**Author**: sike2017 | **Comments**: 10

Apologize if this is a noob question. When I run 
```
python scripts/img2img.py --prompt "A fantasy landscape, trending on artstation" --init-img d:\code\Painter\astronaut_rides_horse.png --strength 0.8
```
I got output:
```
Global seed set to 42
Loading model from models/ldm/stable-diffusion-v1/model.ckpt
Global Step: 470000
LatentDiffusion: Running in eps-prediction mode
DiffusionWrapper has 859.52 M params.
making attention of type 'vanilla' with 512 in_channels
Working with z of shape (1, 4, 32, 32) = 4096 dimensions.
making attention of type 'vanilla' with 512 in_channels
Traceback (most recent call last):
  File "d:\code\stable-diffusion\scripts\img2img.py", line 293, in <module>
    main()
  File "d:\code\stable-diffusion\scripts\img2img.py", line 200, in main
    model = load_model_from_config(config, f"{opt.ckpt}")
  File "d:\code\stable-diffusion\scripts\img2img.py", line 34, in load_model_from_config
    model = instantiate_from_config(config.model)
  File "D:\ProgramData\Anaconda3\envs\dmodel2\lib\site-packages\ldm\util.py", line 78, in instantiate_from_config
    return get_obj_from_str(config["target"])(**config.get("params", dict()))
  File "D:\ProgramData\Anaconda3\envs\dmodel2\lib\site-packages\ldm\models\diffusion\ddpm.py", line 461, in __init__
    self.instantiate_cond_stage(cond_stage_config)
  File "D:\ProgramData\Anaconda3\envs\dmodel2\lib\site-packages\ldm\models\diffusion\ddpm.py", line 519, in instantiate_cond_stage
    model = instantiate_from_config(config)
  File "D:\ProgramData\Anaconda3\envs\dmodel2\lib\site-packages\ldm\util.py", line 78, in instantiate_from_config
    return get_obj_from_str(config["target"])(**config.get("params", dict()))
  File "D:\ProgramData\Anaconda3\envs\dmodel2\lib\site-packages\ldm\util.py", line 86, in get_obj_from_str
    return getattr(importlib.import_module(module, package=None), cls)
AttributeError: module 'ldm.modules.encoders.modules' has no attribute 'FrozenCLIPEmbedder'
```

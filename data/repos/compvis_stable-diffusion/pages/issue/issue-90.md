---
title: Can't load tokenizer for 'openai/clip-vit-large-patch14'
type: issue
slug: issue-90
createdAt: '2022-08-25T12:15:35Z'
number: 90
state: open
labels: []
author: CaveHEX
assignees: []
comments: 13
created_at: '2022-08-25T12:15:35Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/90'
---
# Can't load tokenizer for 'openai/clip-vit-large-patch14'

**State**: open | **Labels**: none
**Author**: CaveHEX | **Comments**: 13

I haven't seen this issue mentioned here, nor can I find help on the matter, or even after trying to debug it on my own, any suggestion would be welcome, hoping the issue is on my side.

```
(ldm) D:\DATA\AI\STABLE_DIFFUSION\stable-diffusion>python scripts\orig_scripts\txt2img.py --prompt "hello world" --n_samples 1 --W 200 --H 200
Global seed set to 42
Loading model from models/ldm/stable-diffusion-v1/model.ckpt
Global Step: 470000
LatentDiffusion: Running in eps-prediction mode
DiffusionWrapper has 859.52 M params.
making attention of type 'vanilla' with 512 in_channels
Working with z of shape (1, 4, 32, 32) = 4096 dimensions.
making attention of type 'vanilla' with 512 in_channels
Traceback (most recent call last):
  File "scripts\orig_scripts\txt2img.py", line 318, in <module>
    main()
  File "scripts\orig_scripts\txt2img.py", line 197, in main
    model = load_model_from_config(config, f"{opt.ckpt}")
  File "scripts\orig_scripts\txt2img.py", line 35, in load_model_from_config
    model = instantiate_from_config(config.model)
  File "d:\data\ai\stable_diffusion\stable-diffusion\ldm\util.py", line 83, in instantiate_from_config
    return get_obj_from_str(config["target"])(**config.get("params", dict()))
  File "d:\data\ai\stable_diffusion\stable-diffusion\ldm\models\diffusion\ddpm.py", line 462, in __init__
    self.instantiate_cond_stage(cond_stage_config)
  File "d:\data\ai\stable_diffusion\stable-diffusion\ldm\models\diffusion\ddpm.py", line 520, in instantiate_cond_stage
    model = instantiate_from_config(config)
  File "d:\data\ai\stable_diffusion\stable-diffusion\ldm\util.py", line 83, in instantiate_from_config
    return get_obj_from_str(config["target"])(**config.get("params", dict()))
  File "d:\data\ai\stable_diffusion\stable-diffusion\ldm\modules\encoders\modules.py", line 149, in __init__
    self.tokenizer = CLIPTokenizer.from_pretrained(version,local_files_only=True)
  File "C:\Users\Matthew\anaconda3\envs\ldm\lib\site-packages\transformers\tokenization_utils_base.py", line 1768, in from_pretrained
    raise EnvironmentError(
OSError: Can't load tokenizer for 'openai/clip-vit-large-patch14'. If you were trying to load it from 'https://huggingface.co/models', make sure you don't have a local directory with the same name. Otherwise, make sure 'openai/clip-vit-large-patch14' is the correct path to a directory containing all relevant files for a CLIPTokenizer tokenizer.
```

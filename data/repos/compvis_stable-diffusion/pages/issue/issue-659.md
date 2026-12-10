---
title: Can't load tokenizer for 'openai/clip-vit-large-patch14'
type: issue
slug: issue-659
createdAt: '2023-03-12T16:29:50Z'
number: 659
state: closed
labels: []
author: TsundereGod
assignees: []
comments: 2
created_at: '2023-03-12T16:29:50Z'
closed_at: '2023-04-06T12:58:30Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/659'
---
# Can't load tokenizer for 'openai/clip-vit-large-patch14'

**State**: closed | **Labels**: none
**Author**: TsundereGod | **Comments**: 2

I have tried troubleshooting this issues and asking others for help, but I can't seem to get this issue fixed. 

```
Creating model from config: C:\Users\Kevin\Downloads\AI Art\stable-diffusion-webui\configs\v1-inference.yaml
LatentDiffusion: Running in eps-prediction mode
DiffusionWrapper has 859.52 M params.
Failed to create model quickly; will retry using slow method.
LatentDiffusion: Running in eps-prediction mode
DiffusionWrapper has 859.52 M params.
loading stable diffusion model: OSError
Traceback (most recent call last):
  File "C:\Users\Kevin\Downloads\AI Art\stable-diffusion-webui\webui.py", line 136, in initialize
    modules.sd_models.load_model()
  File "C:\Users\Kevin\Downloads\AI Art\stable-diffusion-webui\modules\sd_models.py", line 406, in load_model
    sd_model = instantiate_from_config(sd_config.model)
  File "C:\Users\Kevin\Downloads\AI Art\stable-diffusion-webui\repositories\stable-diffusion-stability-ai\ldm\util.py", line 79, in instantiate_from_config
    return get_obj_from_str(config["target"])(**config.get("params", dict()))
  File "C:\Users\Kevin\Downloads\AI Art\stable-diffusion-webui\repositories\stable-diffusion-stability-ai\ldm\models\diffusion\ddpm.py", line 563, in __init__
    self.instantiate_cond_stage(cond_stage_config)
  File "C:\Users\Kevin\Downloads\AI Art\stable-diffusion-webui\repositories\stable-diffusion-stability-ai\ldm\models\diffusion\ddpm.py", line 630, in instantiate_cond_stage
    model = instantiate_from_config(config)
  File "C:\Users\Kevin\Downloads\AI Art\stable-diffusion-webui\repositories\stable-diffusion-stability-ai\ldm\util.py", line 79, in instantiate_from_config
    return get_obj_from_str(config["target"])(**config.get("params", dict()))
  File "C:\Users\Kevin\Downloads\AI Art\stable-diffusion-webui\repositories\stable-diffusion-stability-ai\ldm\modules\encoders\modules.py", line 99, in __init__
    self.tokenizer = CLIPTokenizer.from_pretrained(version)
  File "C:\Users\Kevin\Downloads\AI Art\stable-diffusion-webui\venv\lib\site-packages\transformers\tokenization_utils_base.py", line 1785, in from_pretrained
    raise EnvironmentError(
OSError: Can't load tokenizer for 'openai/clip-vit-large-patch14'. If you were trying to load it from 'https://huggingface.co/models', make sure you don't have a local directory with the same name. Otherwise, make sure 'openai/clip-vit-large-patch14' is the correct path to a directory containing all relevant files for a CLIPTokenizer tokenizer.


Stable diffusion model failed to load, exiting
Press any key to continue . . .
```

Novice here, so thanks for any help!

---
title: Getting runtime error after successfully running a couple times
type: issue
slug: issue-247
createdAt: '2022-09-09T17:54:02Z'
number: 247
state: open
labels: []
author: ZenaMel
assignees: []
comments: 20
created_at: '2022-09-09T17:54:02Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/247'
---
# Getting runtime error after successfully running a couple times

**State**: open | **Labels**: none
**Author**: ZenaMel | **Comments**: 20

I was playing around and entered a couple prompts successfully but at some point it stopped working and I'm getting following stacktrace:

```
(ldm) C:\SoftwareDevelopment\StabilityAI\stable-diffusion>python optimizedSD/optimized_txt2img.py --prompt "david beckam, oil_painting, headshot" --H 100 --W 100 --n_iter 1 --n_samples 1 --ddim_steps 
50 --skip_grid --turbo --precision full
Global seed set to 475985
Loading model from models/ldm/stable-diffusion-v1/model.ckpt
Global Step: 470000
UNet: Running in eps-prediction mode
CondStage: Running in eps-prediction mode
Traceback (most recent call last):
  File "C:\miniconda3\envs\ldm\lib\site-packages\transformers\configuration_utils.py", line 650, in _get_config_dict
    config_dict = cls._dict_from_json_file(resolved_config_file)
  File "C:\miniconda3\envs\ldm\lib\site-packages\transformers\configuration_utils.py", line 734, in _dict_from_json_file
    return json.loads(text)
  File "C:\miniconda3\envs\ldm\lib\json\__init__.py", line 357, in loads
    return _default_decoder.decode(s)
  File "C:\miniconda3\envs\ldm\lib\json\decoder.py", line 337, in decode
    obj, end = self.raw_decode(s, idx=_w(s, 0).end())
  File "C:\miniconda3\envs\ldm\lib\json\decoder.py", line 353, in raw_decode
    obj, end = self.scan_once(s, idx)
json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes: line 88 column 3 (char 2317)

During handling of the above exception, another exception occurred:

Traceback (most recent call last):
  File "txt2img.py", line 211, in <module>
    modelCS = instantiate_from_config(config.modelCondStage)
  File "c:\softwaredevelopment\stabilityai\stable-diffusion\ldm\util.py", line 85, in instantiate_from_config
    return get_obj_from_str(config["target"])(**config.get("params", dict()))
  File "c:\softwaredevelopment\stabilityai\stable-diffusion\optimizedSD\ddpm.py", line 262, in __init__
    self.instantiate_cond_stage(cond_stage_config)
  File "c:\softwaredevelopment\stabilityai\stable-diffusion\optimizedSD\ddpm.py", line 282, in instantiate_cond_stage
    model = instantiate_from_config(config)
  File "c:\softwaredevelopment\stabilityai\stable-diffusion\ldm\util.py", line 85, in instantiate_from_config
    return get_obj_from_str(config["target"])(**config.get("params", dict()))
  File "c:\softwaredevelopment\stabilityai\stable-diffusion\ldm\modules\encoders\modules.py", line 142, in __init__
    self.transformer = CLIPTextModel.from_pretrained(version)
  File "C:\miniconda3\envs\ldm\lib\site-packages\transformers\modeling_utils.py", line 1764, in from_pretrained
    config, model_kwargs = cls.config_class.from_pretrained(
  File "C:\miniconda3\envs\ldm\lib\site-packages\transformers\models\clip\configuration_clip.py", line 126, in from_pretrained
    config_dict, kwargs = cls.get_config_dict(pretrained_model_name_or_path, **kwargs)
  File "C:\miniconda3\envs\ldm\lib\site-packages\transformers\configuration_utils.py", line 553, in get_config_dict
    config_dict, kwargs = cls._get_config_dict(pretrained_model_name_or_path, **kwargs)
  File "C:\miniconda3\envs\ldm\lib\site-packages\transformers\configuration_utils.py", line 652, in _get_config_dict
    raise EnvironmentError(
OSError: It looks like the config file at 'C:\Users\STUDIUM/.cache\huggingface\transformers\9c24e6cd9f499d02c4f21a033736dabd365962dc80fe3aeb57a8f85ea45a20a3.26fead7ea4f0f843f6eb4055dfd25693f1a71f3c6871b184042d4b126244e142' is not a valid JSON file.
```

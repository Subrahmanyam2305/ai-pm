---
title: Bug involving downloads / configs
type: issue
slug: issue-248
createdAt: '2022-09-09T18:13:06Z'
number: 248
state: closed
labels: []
author: Cyclicz
assignees: []
comments: 28
created_at: '2022-09-09T18:13:06Z'
closed_at: '2022-09-09T19:34:49Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/248'
---
# Bug involving downloads / configs

**State**: closed | **Labels**: none
**Author**: Cyclicz | **Comments**: 28

I've been messing around with stable-diffusion for a few days now. It's been quite amazing what it's capable of! It's been very reliable but today after trying to generate a prompt I see it download a file out of nowhere and then proceed to throw a fatal error shortly afterwards. It now refuses to generate anything else and keeps throwing the same error. Normally I'd trace it further myself, but I'm not very familiar with this codebase as of yet. I'll submit a copy of the terminal output below and keep around a copy of the broken version in case you have any specific questions. I'm running this on Debian and all the rest of the relevant information to get acquainted should be in the terminal output below.

```(ldm) ┌──(ilak㉿TRITON)-[~/stable-diffusion]
└─$ python scripts/txt2img.py --prompt "a monkey riding a bike in the city" --plms --ckpt sd-v1-4.ckpt --skip_grid --n_samples 1 --seed 34 
Global seed set to 34
Loading model from sd-v1-4.ckpt
Global Step: 470000
LatentDiffusion: Running in eps-prediction mode
DiffusionWrapper has 859.52 M params.
making attention of type 'vanilla' with 512 in_channels
Working with z of shape (1, 4, 32, 32) = 4096 dimensions.
making attention of type 'vanilla' with 512 in_channels
Downloading: 100%|████████████████████████████████████████████████████████████████████████████████████████████████████████████████████████████████| 4.42k/4.42k [00:00<00:00, 1.73MB/s]
Traceback (most recent call last):
  File "/home/ilak/miniconda3/envs/ldm/lib/python3.8/site-packages/transformers/configuration_utils.py", line 650, in _get_config_dict
    config_dict = cls._dict_from_json_file(resolved_config_file)
  File "/home/ilak/miniconda3/envs/ldm/lib/python3.8/site-packages/transformers/configuration_utils.py", line 734, in _dict_from_json_file
    return json.loads(text)
  File "/home/ilak/miniconda3/envs/ldm/lib/python3.8/json/__init__.py", line 357, in loads
    return _default_decoder.decode(s)
  File "/home/ilak/miniconda3/envs/ldm/lib/python3.8/json/decoder.py", line 337, in decode
    obj, end = self.raw_decode(s, idx=_w(s, 0).end())
  File "/home/ilak/miniconda3/envs/ldm/lib/python3.8/json/decoder.py", line 353, in raw_decode
    obj, end = self.scan_once(s, idx)
json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes: line 88 column 3 (char 2317)

During handling of the above exception, another exception occurred:

Traceback (most recent call last):
  File "scripts/txt2img.py", line 361, in <module>
    main()
  File "scripts/txt2img.py", line 257, in main
    model = load_model_from_config(config, f"{opt.ckpt}")
  File "scripts/txt2img.py", line 54, in load_model_from_config
    model = instantiate_from_config(config.model)
  File "/home/ilak/stable-diffusion/ldm/util.py", line 85, in instantiate_from_config
    return get_obj_from_str(config["target"])(**config.get("params", dict()))
  File "/home/ilak/stable-diffusion/ldm/models/diffusion/ddpm.py", line 461, in __init__
    self.instantiate_cond_stage(cond_stage_config)
  File "/home/ilak/stable-diffusion/ldm/models/diffusion/ddpm.py", line 519, in instantiate_cond_stage
    model = instantiate_from_config(config)
  File "/home/ilak/stable-diffusion/ldm/util.py", line 85, in instantiate_from_config
    return get_obj_from_str(config["target"])(**config.get("params", dict()))
  File "/home/ilak/stable-diffusion/ldm/modules/encoders/modules.py", line 142, in __init__
    self.transformer = CLIPTextModel.from_pretrained(version)
  File "/home/ilak/miniconda3/envs/ldm/lib/python3.8/site-packages/transformers/modeling_utils.py", line 1764, in from_pretrained
    config, model_kwargs = cls.config_class.from_pretrained(
  File "/home/ilak/miniconda3/envs/ldm/lib/python3.8/site-packages/transformers/models/clip/configuration_clip.py", line 126, in from_pretrained
    config_dict, kwargs = cls.get_config_dict(pretrained_model_name_or_path, **kwargs)
  File "/home/ilak/miniconda3/envs/ldm/lib/python3.8/site-packages/transformers/configuration_utils.py", line 553, in get_config_dict
    config_dict, kwargs = cls._get_config_dict(pretrained_model_name_or_path, **kwargs)
  File "/home/ilak/miniconda3/envs/ldm/lib/python3.8/site-packages/transformers/configuration_utils.py", line 652, in _get_config_dict
    raise EnvironmentError(
OSError: It looks like the config file at '/home/ilak/.cache/huggingface/transformers/9c24e6cd9f499d02c4f21a033736dabd365962dc80fe3aeb57a8f85ea45a20a3.26fead7ea4f0f843f6eb4055dfd25693f1a71f3c6871b184042d4b126244e142' is not a valid JSON file.```

---
title: 'TypeError: __init__() got an unexpected keyword argument ''device_map'''
type: issue
slug: issue-399
createdAt: '2022-10-18T23:10:57Z'
number: 399
state: closed
labels: []
author: arnaudvl
assignees: []
comments: 2
created_at: '2022-10-18T23:10:57Z'
closed_at: '2022-10-19T15:41:56Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/399'
---
# TypeError: __init__() got an unexpected keyword argument 'device_map'

**State**: closed | **Labels**: none
**Author**: arnaudvl | **Comments**: 2

Installing in a clean enviornment via:
```
conda env create -f environment.yaml
conda activate ldm
```
And trying to run the example from the [README](https://github.com/CompVis/stable-diffusion#diffusers-integration):
```python
from torch import autocast
from diffusers import StableDiffusionPipeline

pipe = StableDiffusionPipeline.from_pretrained(
	"CompVis/stable-diffusion-v1-4", 
	use_auth_token=True
).to("cuda")
```

I get the above error:
```TypeError: __init__() got an unexpected keyword argument 'device_map'```

Full error message:
```python
---------------------------------------------------------------------------
TypeError                                 Traceback (most recent call last)
Input In [1], in <cell line: 5>()
      2 from torch import autocast
      3 from diffusers import StableDiffusionPipeline
----> 5 pipe = StableDiffusionPipeline.from_pretrained("CompVis/stable-diffusion-v1-4", use_auth_token=True).to("cuda")

File ~/anaconda3/envs/ldm/lib/python3.8/site-packages/diffusers/pipeline_utils.py:517, in DiffusionPipeline.from_pretrained(cls, pretrained_model_name_or_path, **kwargs)
    515 # check if the module is in a subdirectory
    516 if os.path.isdir(os.path.join(cached_folder, name)):
--> 517     loaded_sub_model = load_method(os.path.join(cached_folder, name), **loading_kwargs)
    518 else:
    519     # else load from the root directory
    520     loaded_sub_model = load_method(cached_folder, **loading_kwargs)

File ~/anaconda3/envs/ldm/lib/python3.8/site-packages/transformers/modeling_utils.py:2024, in PreTrainedModel.from_pretrained(cls, pretrained_model_name_or_path, *model_args, **kwargs)
   2022 else:
   2023     with no_init_weights(_enable=_fast_init):
-> 2024         model = cls(config, *model_args, **model_kwargs)
   2026 if from_tf:
   2027     if resolved_archive_file.endswith(".index"):
   2028         # Load from a TensorFlow 1.X checkpoint - provided by original authors

TypeError: __init__() got an unexpected keyword argument 'device_map'
```
Any advice on how to resolve this? It looks like a potential version mismatch even though the install follows the recommended way?

Thanks!

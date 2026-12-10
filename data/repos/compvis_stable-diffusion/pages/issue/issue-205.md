---
title: please Help with this error
type: issue
slug: issue-205
createdAt: '2022-09-06T22:07:20Z'
number: 205
state: open
labels: []
author: DataPharmacy
assignees: []
comments: 5
created_at: '2022-09-06T22:07:20Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/205'
---
# please Help with this error

**State**: open | **Labels**: none
**Author**: DataPharmacy | **Comments**: 5

python scripts/txt2img.py --prompt "god" --plms --ckpt sd-v1-4.ckpt --skip_grid --n_samples 1

Global seed set to 42
Loading model from sd-v1-4.ckpt
Traceback (most recent call last):
  File "scripts/txt2img.py", line 344, in <module>
    main()
  File "scripts/txt2img.py", line 240, in main
    model = load_model_from_config(config, f"{opt.ckpt}")
  File "scripts/txt2img.py", line 50, in load_model_from_config
    pl_sd = torch.load(ckpt, map_location="cpu")
  File "/home/useradd/anaconda3/envs/ldm/lib/python3.8/site-packages/torch/serialization.py", line 713, in load
    return _legacy_load(opened_file, map_location, pickle_module, **pickle_load_args)
  File "/home/useradd/anaconda3/envs/ldm/lib/python3.8/site-packages/torch/serialization.py", line 920, in _legacy_load
    magic_number = pickle_module.load(f, **pickle_load_args)
_pickle.UnpicklingError: invalid load key, 'W'.

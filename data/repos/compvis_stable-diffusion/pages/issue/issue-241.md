---
title: 'Multi GPU generating '
type: issue
slug: issue-241
createdAt: '2022-09-09T08:32:17Z'
number: 241
state: closed
labels: []
author: emilycodestar
assignees: []
comments: 7
created_at: '2022-09-09T08:32:17Z'
closed_at: '2022-09-12T07:04:47Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/241'
---
# Multi GPU generating 

**State**: closed | **Labels**: none
**Author**: emilycodestar | **Comments**: 7

How to use multiple gpus?
I try to modify code, but there is an error:

` AttributeError: 'DataParallel' object has no attribute 'num_timesteps'`

Here is modification:
```
device = torch.device("cuda") if torch.cuda.is_available() else torch.device("cpu")
config = OmegaConf.load(f"{opt.config}")
model = load_model_from_config(config, f"{opt.ckpt}")
model = torch.nn.DataParallel(model, device_ids = [0, 1])
model = model.to(device)
```
instead of 
```
device = torch.device("cuda") if torch.cuda.is_available() else torch.device("cpu")
config = OmegaConf.load(f"{opt.config}")
model = load_model_from_config(config, f"{opt.ckpt}")
model = model.to(device)
```
Full error log:

```
C:\Users\kgera\.conda\envs\ldm\lib\site-packages\torch\nn\parallel\data_parallel.py:30: UserWarning:
    There is an imbalance between your GPUs. You may want to exclude GPU 1 which
    has less than 75% of the memory or cores of GPU 0. You can do so by setting
    the device_ids argument to DataParallel, or by setting the CUDA_VISIBLE_DEVICES
    environment variable.
  warnings.warn(imbalance_warn.format(device_ids[min_pos], device_ids[max_pos]))
Traceback (most recent call last):
  File ".\scripts\txt2img.py", line 282, in <module>
    main()
  File ".\scripts\txt2img.py", line 197, in main
    sampler = PLMSSampler(model)
  File "c:\users\kgera\desktop\stable-diffusiton\stable-diffusion\ldm\models\diffusion\plms.py", line 15, in __init__
    self.ddpm_num_timesteps = model.num_timesteps
  File "C:\Users\kgera\.conda\envs\ldm\lib\site-packages\torch\nn\modules\module.py", line 1207, in __getattr__
    raise AttributeError("'{}' object has no attribute '{}'".format(
AttributeError: 'DataParallel' object has no attribute 'num_timesteps'
```
As i understand, this error occurs because model try to call some class method which was not implemented for nn.DataParallel model. So there is any option to start generating for multi gpu devices?  

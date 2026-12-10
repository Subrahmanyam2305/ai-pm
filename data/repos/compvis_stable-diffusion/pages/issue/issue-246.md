---
title: TypeError when trying to run
type: issue
slug: issue-246
createdAt: '2022-09-09T15:23:31Z'
number: 246
state: closed
labels: []
author: ZenaMel
assignees: []
comments: 1
created_at: '2022-09-09T15:23:31Z'
closed_at: '2022-09-09T15:34:07Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/246'
---
# TypeError when trying to run

**State**: closed | **Labels**: none
**Author**: ZenaMel | **Comments**: 1

Stacktrace:

```
(ldm) C:\SoftwareDevelopment\StabilityAI\stable-diffusion>python scripts/txt2img.py --prompt "cat" --precision=full 
Global seed set to 42
Loading model from models/ldm/stable-diffusion-v1/model.ckpt
Global Step: 470000
Traceback (most recent call last):
  File "scripts/txt2img.py", line 344, in <module>
    main()
  File "scripts/txt2img.py", line 240, in main
    model = load_model_from_config(config, f"{opt.ckpt}")
  File "scripts/txt2img.py", line 54, in load_model_from_config
    model = instantiate_from_config(config.model)
  File "c:\softwaredevelopment\stabilityaiextended\stable-diffusion\ldm\util.py", line 89, in instantiate_from_config
    return get_obj_from_str(config['target'])(
TypeError: __init__() missing 1 required positional argument: 'personalization_config'
```



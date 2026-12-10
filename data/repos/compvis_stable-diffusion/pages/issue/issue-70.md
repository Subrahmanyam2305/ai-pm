---
title: Cannot install or access proper dependencies
type: issue
slug: issue-70
createdAt: '2022-08-23T18:12:42Z'
number: 70
state: open
labels: []
author: Dimitar971
assignees: []
comments: 7
created_at: '2022-08-23T18:12:42Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/70'
---
# Cannot install or access proper dependencies

**State**: open | **Labels**: none
**Author**: Dimitar971 | **Comments**: 7

When first attempting to run the program in the ldm environment, I get certain errors about the dependencies. When I try to run either txt2img.py or img2img.py, it attempts to access certain modules which apparently were not installed. For instance

```
Traceback (most recent call last):
  File "optimizedSD/optimized_txt2img.py", line 6, in <module>
    from omegaconf import OmegaConf
ModuleNotFoundError: No module named 'omegaconf'
```

It does this for almost every module. I try to install these modules myself, but not all of them can be found. After installing the ones in the script I am running, it gives an error that modules that are used by ldm are missing.

In this case have I missed something or is something wrong with the modules?

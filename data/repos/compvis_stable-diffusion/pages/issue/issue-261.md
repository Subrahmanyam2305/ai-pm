---
title: ldm module not found in txt2img
type: issue
slug: issue-261
createdAt: '2022-09-10T23:32:55Z'
number: 261
state: open
labels: []
author: Bstrum36
assignees: []
comments: 18
created_at: '2022-09-10T23:32:55Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/261'
---
# ldm module not found in txt2img

**State**: open | **Labels**: none
**Author**: Bstrum36 | **Comments**: 18

I am running windows 10 and using condo..

I have  cloned the git CompVis/stable-diffusion
C:\Users\Conda\ldm\stable-diffusion-main

After a long process I have all the modules installed 

I get this when I try txt2img.py

PS C:\Users\Conda\ldm\stable-diffusion-main\scripts> python txt2img.py --prompt "a photograph of an astronaut riding a horse" --plms 
Traceback (most recent call last):
  File "C:\Users\Conda\ldm\stable-diffusion-main\scripts\txt2img.py", line 18, in <module>
    from ldm.util import instantiate_from_config
ModuleNotFoundError: No module named 'ldm'

Please advise




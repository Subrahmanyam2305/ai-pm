---
title: 'ModuleNotFoundError: No module named ''ldm.util''; ''ldm'' is not a package'
type: issue
slug: issue-818
createdAt: '2023-12-18T13:27:24Z'
number: 818
state: open
labels: []
author: zxk72
assignees: []
comments: 3
created_at: '2023-12-18T13:27:24Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/818'
---
# ModuleNotFoundError: No module named 'ldm.util'; 'ldm' is not a package

**State**: open | **Labels**: none
**Author**: zxk72 | **Comments**: 3

When I run the command 
`python scripts/txt2img.py --prompt "a photograph of an astronaut riding a horse" --plms`, 
it returns an error:
Traceback (most recent call last):
  File "scripts/txt2img.py", line 17, in <module>
    from ldm.util import instantiate_from_config
ModuleNotFoundError: No module named 'ldm.util'; 'ldm' is not a package


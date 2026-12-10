---
title: 'ModuleNotFoundError: No module named ''ldm.util''; ''ldm'' is not a package'
type: issue
tags:
  - issue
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


---
title: No module named 'ldm.util'; 'ldm' is not a package
type: issue
tags:
  - issue
---
# No module named 'ldm.util'; 'ldm' is not a package

**State**: closed | **Labels**: none
**Author**: kechan | **Comments**: 9

I tried "python scripts/txt2img.py --prompt "a photograph of an astronaut riding a horse" --plms --ckpt ~/tmp/sd-v1-4.ckpt --skip_grid --n_sample 1"

but got this (in addition to "Error when calling Cognitive Face API"

Traceback (most recent call last):
  File "scripts/txt2img.py", line 17, in <module>
    from ldm.util import instantiate_from_config
ModuleNotFoundError: No module named 'ldm.util'; 'ldm' is not a package

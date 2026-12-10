---
title: self.split_input_params NOT DEFINED
type: issue
tags:
  - issue
---
# self.split_input_params NOT DEFINED

**State**: open | **Labels**: none
**Author**: wenhaochai | **Comments**: 2

Hi, I found that in ./ldm/models/diffusion/ddpm.py L965:  `if hasattr(self, "split_input_params"):`, but I can't find any definition of `split_input_params` in code/configs. Is it in TODO list or should be del?

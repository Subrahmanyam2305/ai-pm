---
title: Loss Logvar Scaling
type: issue
tags:
  - issue
---
# Loss Logvar Scaling

**State**: open | **Labels**: none
**Author**: jtawade | **Comments**: 3

During training why is the loss scaled by a log variance value that is learned by the model? 

https://github.com/CompVis/stable-diffusion/blob/ce05de28194041e030ccfc70c635fe3707cdfc30/ldm/models/diffusion/ddpm.py#L1031

This log variance value isn't seemed to be used anywhere else except to scale the loss. 

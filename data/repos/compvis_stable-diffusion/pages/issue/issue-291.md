---
title: img2img.py with strength == 1 causes cuda error
type: issue
slug: issue-291
createdAt: '2022-09-17T13:57:55Z'
number: 291
state: open
labels: []
author: Shershebnev
assignees: []
comments: 1
created_at: '2022-09-17T13:57:55Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/291'
---
# img2img.py with strength == 1 causes cuda error

**State**: open | **Labels**: none
**Author**: Shershebnev | **Comments**: 1

Calling img2img.py with strength equal to 1 causes `RuntimeError: CUDA error: device-side assert triggered`.
Actual cuda error is
```aten/src/ATen/native/cuda/ScatterGatherKernel.cu:111: operator(): block: [0,0,0], thread: [0,0,0] Assertion `idx_dim >= 0 && idx_dim < index_size && "index out of bounds"` failed.``` which happens in this line https://github.com/CompVis/stable-diffusion/blob/main/ldm/modules/diffusionmodules/util.py#L98. From what I can see with `strength = 1` it tries to access element at index 50 whereas the actual shape of the tensor is 50, which makes the last element index 49 (that is with `opt.ddim_steps` left as default).
Setting ddim_steps to 51 (or higher) seems to solve the problem. Is this a correct solution?

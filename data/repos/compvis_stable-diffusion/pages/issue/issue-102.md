---
title: txt2img.py generates 2 images when --n_samples is set to 1
type: issue
slug: issue-102
createdAt: '2022-08-26T16:01:58Z'
number: 102
state: open
labels: []
author: dtardacreagia
assignees: []
comments: 2
created_at: '2022-08-26T16:01:58Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/102'
---
# txt2img.py generates 2 images when --n_samples is set to 1

**State**: open | **Labels**: none
**Author**: dtardacreagia | **Comments**: 2

When I execute  ```python txt2img.py --prompt "$prompt"  --plms --ddim_steps 100 --skip_grid --n_samples 1 ```, the script always generates two images in a Debian 10 with Cuda drivers.

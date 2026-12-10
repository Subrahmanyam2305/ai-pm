---
title: 'img2img.py FileNotFoundError: [Errno 2]'
type: issue
slug: issue-189
createdAt: '2022-09-04T23:11:58Z'
number: 189
state: open
labels: []
author: ThreeTwoBravo
assignees: []
comments: 9
created_at: '2022-09-04T23:11:58Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/189'
---
# img2img.py FileNotFoundError: [Errno 2]

**State**: open | **Labels**: none
**Author**: ThreeTwoBravo | **Comments**: 9

I'm a Linux noob so I've more than likely for my path wrong, anyone able to help on this? I have a "inputs" sub folder/directory in my stable diffusion directory and using this to point to the img:

python scripts/img2img.py --prompt "highly detailed,charcoal portrait" --init-img inputs/00030.png --strength 0.8

but get this error:

 FileNotFoundError: [Errno 2] No such file or directory: 'models/ldm/stable-diffusion-v1/model.ckpt' 



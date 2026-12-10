---
title: 'img2img.py FileNotFoundError: [Errno 2]'
type: issue
tags:
  - issue
---
# img2img.py FileNotFoundError: [Errno 2]

**State**: open | **Labels**: none
**Author**: ThreeTwoBravo | **Comments**: 9

I'm a Linux noob so I've more than likely for my path wrong, anyone able to help on this? I have a "inputs" sub folder/directory in my stable diffusion directory and using this to point to the img:

python scripts/img2img.py --prompt "highly detailed,charcoal portrait" --init-img inputs/00030.png --strength 0.8

but get this error:

 FileNotFoundError: [Errno 2] No such file or directory: 'models/ldm/stable-diffusion-v1/model.ckpt' 



---
title: No module found named cv2
type: issue
tags:
  - issue
---
# No module found named cv2

**State**: open | **Labels**: none
**Author**: VertofChest | **Comments**: 9

(ldm) C:\StableDiff\stable-diffusion-main>set /P id=Enter Prompt And Options :
Enter Prompt And Options :

(ldm) C:\StableDiff\stable-diffusion-main>python "scripts\txt2img.py" --ckpt "model 1.3.ckpt" --config "configs\stable-diffusion\v1-inference.yaml"
Traceback (most recent call last):
  File "scripts\txt2img.py", line 2, in <module>
    import cv2
ModuleNotFoundError: No module named 'cv2'

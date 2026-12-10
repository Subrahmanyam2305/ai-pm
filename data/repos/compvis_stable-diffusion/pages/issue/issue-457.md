---
title: >-
  The procedure entry point inflateValidate could not be located in the dynamic
  link library C:\Users\Vert\anaconda3\envs\ldm\Library\bin\libpng16.dll. 
type: issue
slug: issue-457
createdAt: '2022-11-04T05:47:10Z'
number: 457
state: open
labels: []
author: VertofChest
assignees: []
comments: 1
created_at: '2022-11-04T05:47:10Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/457'
---
# The procedure entry point inflateValidate could not be located in the dynamic link library C:\Users\Vert\anaconda3\envs\ldm\Library\bin\libpng16.dll. 

**State**: open | **Labels**: none
**Author**: VertofChest | **Comments**: 1

I get this issue when trying to generator a blank prompt after installing im-watermark.

> ---------------------------
> python.exe - Entry Point Not Found
> ---------------------------
> The procedure entry point inflateValidate could not be located in the dynamic link library C:\Users\Vert\anaconda3\envs\ldm\Library\bin\libpng16.dll. 
> ---------------------------
> OK   
> ---------------------------
> 

`(ldm) C:\StableDiff\stable-diffusion-main>"SD HighRam RunStableDiffusion.bat"

(ldm) C:\StableDiff\stable-diffusion-main>call C:\Users\Vert\anaconda3\Scripts\activate.bat ldm

(ldm) C:\StableDiff\stable-diffusion-main>set /P id=Enter Prompt And Options :
Enter Prompt And Options :

(ldm) C:\StableDiff\stable-diffusion-main>python "scripts\txt2img.py" --ckpt "model 1.3.ckpt" --config "configs\stable-diffusion\v1-inference.yaml"
C:\Users\Vert\anaconda3\envs\ldm\lib\site-packages\torchvision\io\image.py:13: UserWarning: Failed to load image Python extension: [WinError 127] The specified procedure could not be found
  warn(f"Failed to load image Python extension: {e}")
Traceback (most recent call last):
  File "scripts\txt2img.py", line 17, in <module>
    from ldm.util import instantiate_from_config
ModuleNotFoundError: No module named 'ldm'

(ldm) C:\StableDiff\stable-diffusion-main>cmd /k`

I get this issue when trying to generator a blank prompt after installing im-watermark. What gives?

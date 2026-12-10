---
title: im trying to test the ai on my local pc and i cant get it to work
type: issue
slug: issue-104
createdAt: '2022-08-26T18:58:01Z'
number: 104
state: open
labels: []
author: EiderFC
assignees: []
comments: 7
created_at: '2022-08-26T18:58:01Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/104'
---
# im trying to test the ai on my local pc and i cant get it to work

**State**: open | **Labels**: none
**Author**: EiderFC | **Comments**: 7

im trying to test the ai on my local pc and i cant get it to work

E:\IA-Local\stable-diffusion-main>set /P id=Enter Prompt And Options :
Enter Prompt And Options : --prompt "a dog photo"

E:\IA-Local\stable-diffusion-main>python "scripts\txt2img.py" --ckpt "model 1.3.ckpt" --config "configs\stable-diffusion\v1-inference.yaml" --prompt "a dog photo"
Traceback (most recent call last):
  File "E:\IA-Local\stable-diffusion-main\scripts\txt2img.py", line 17, in <module>
    from ldm.util import instantiate_from_config
  File "C:\Users\zhixi\AppData\Local\Packages\PythonSoftwareFoundation.Python.3.10_qbz5n2kfra8p0\LocalCache\local-packages\Python310\site-packages\ldm.py", line 20
    print self.face_rec_model_path
    ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
SyntaxError: Missing parentheses in call to 'print'. Did you mean print(...)?

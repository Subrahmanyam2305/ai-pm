---
title: Call to print error
type: issue
slug: issue-130
createdAt: '2022-08-30T08:18:39Z'
number: 130
state: open
labels: []
author: Zondakage
assignees: []
comments: 3
created_at: '2022-08-30T08:18:39Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/130'
---
# Call to print error

**State**: open | **Labels**: none
**Author**: Zondakage | **Comments**: 3

Any ideas on how to fix this?

Traceback (most recent call last):
  File "C:\Users\KageStudio\stable-diffusion\scripts\txt2img.py", line 17, in <module>
    from ldm.util import instantiate_from_config
  File "C:\Users\KageStudio\AppData\Roaming\Python\Python39\site-packages\ldm.py", line 20
    print self.face_rec_model_path
          ^
SyntaxError: Missing parentheses in call to 'print'. Did you mean print(self.face_rec_model_path)?
(ldm) PS C:\Users\KageStudio>

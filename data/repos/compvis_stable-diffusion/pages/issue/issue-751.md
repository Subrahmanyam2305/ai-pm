---
title: 'SyntaxError: Missing parentheses'
type: issue
slug: issue-751
createdAt: '2023-06-24T21:32:48Z'
number: 751
state: closed
labels: []
author: SamuDifferent
assignees: []
comments: 0
created_at: '2023-06-24T21:32:48Z'
closed_at: '2023-07-30T11:10:37Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/751'
---
# SyntaxError: Missing parentheses

**State**: closed | **Labels**: none
**Author**: SamuDifferent | **Comments**: 0

When trying the sample prompt (or any prompt), i get the following error:
```
python3 scripts/txt2img.py --prompt "a photograph of an astronaut riding a horse" --plms
Traceback (most recent call last):
  File "scripts/txt2img.py", line 17, in <module>
    from ldm.util import instantiate_from_config
  File "/mnt/(UwU*)/.anaconda3/envs/ldm/lib/python3.8/site-packages/ldm.py", line 20
    print self.face_rec_model_path 
          ^
SyntaxError: Missing parentheses in call to 'print'. Did you mean print(self.face_rec_model_path)?
```
I'm using Ubuntu 22.04 LTS and anaconda.
Any idea on what i did wrong?


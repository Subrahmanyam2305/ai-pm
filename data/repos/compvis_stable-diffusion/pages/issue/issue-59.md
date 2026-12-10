---
title: module has no attribute 'FrozenCLIPEmbedder'
type: issue
slug: issue-59
createdAt: '2022-08-23T01:12:11Z'
number: 59
state: closed
labels: []
author: SPotaufeux
assignees: []
comments: 6
created_at: '2022-08-23T01:12:11Z'
closed_at: '2022-08-25T21:57:29Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/59'
---
# module has no attribute 'FrozenCLIPEmbedder'

**State**: closed | **Labels**: none
**Author**: SPotaufeux | **Comments**: 6

Hello, thanks for the repo and I apologize in advance if it's a noob question, but when I run _python scripts/txt2img.py --prompt "a photograph of an astronaut riding a horse" --plms_ the code seems to run fine, the model is loaded, etc, then I get : 
_Traceback (most recent call last):_
[...]
_AttributeError: module 'ldm.modules.encoders.modules' has no attribute 'FrozenCLIPEmbedder'_

Does anybody know how to solve it ?
(I'm on Windows and I'm working with the latest release of Stable Diffusion, with the model sd-v1-4.ckpt, if it might help)

Thanks in advance

SPotaufeux

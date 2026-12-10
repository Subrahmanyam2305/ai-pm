---
title: Trouble trying to run custom trained Stable Diffusion
type: issue
slug: issue-445
createdAt: '2022-10-31T03:39:16Z'
number: 445
state: open
labels: []
author: BandiIA
assignees: []
comments: 1
created_at: '2022-10-31T03:39:16Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/445'
---
# Trouble trying to run custom trained Stable Diffusion

**State**: open | **Labels**: none
**Author**: BandiIA | **Comments**: 1

I tried to run a trained .ckpt file using the Fast-Dreambooth Colab notebook, i've done it before without any problem, but now I always get this error message when I want to try it:

ImportError: cannot import name 'image_from_url_text' from 'modules.generation_parameters_copypaste' (/content/gdrive/MyDrive/sd/stable-diffusion-webui/modules/generation_parameters_copypaste.py)

PD: I've also tried running it with AUTOMATIC1111 and got the same error, i'll be grateful if someone knows how to fix this.
![image](https://user-images.githubusercontent.com/108831625/198926226-07031cab-31c8-4ea6-a789-b77201a98df4.png)


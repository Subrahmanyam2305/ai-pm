---
title: I wrote a GUI for your project.
type: issue
slug: issue-114
createdAt: '2022-08-28T10:33:58Z'
number: 114
state: open
labels: []
author: 0xBLCKLPTN
assignees: []
comments: 15
created_at: '2022-08-28T10:33:58Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/114'
---
# I wrote a GUI for your project.

**State**: open | **Labels**: none
**Author**: 0xBLCKLPTN | **Comments**: 15

The GUI is written in PyQt5. It is as simple as possible and so far only works with the scripts/txt2img.py
![alt text](https://raw.githubusercontent.com/blcklptn/CompVis-StableDiffusion-Gui/main/screenshot_update.png)

Gui supports parameters such as:
- ddim_steps INT
- seed INT
- prompt STR
- height INT
- width INT
- skip-grid (DEFAULT)
- n_samples 1 (DEFAULT)
- output

Also, the interface shows the result of generation instead of the default ricroll.
Everything is working fine.
Tested on __*Windows 11, MacOS BigSur.*__
Does it make sense to develop this interface in any way?

https://github.com/blcklptn/CompVis-StableDiffusion-Gui

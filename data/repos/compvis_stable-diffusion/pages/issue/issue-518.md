---
title: self.split_input_params NOT DEFINED
type: issue
slug: issue-518
createdAt: '2022-12-02T07:13:18Z'
number: 518
state: open
labels: []
author: wenhaochai
assignees: []
comments: 2
created_at: '2022-12-02T07:13:18Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/518'
---
# self.split_input_params NOT DEFINED

**State**: open | **Labels**: none
**Author**: wenhaochai | **Comments**: 2

Hi, I found that in ./ldm/models/diffusion/ddpm.py L965:  `if hasattr(self, "split_input_params"):`, but I can't find any definition of `split_input_params` in code/configs. Is it in TODO list or should be del?

---
title: Issues installing requirements via webui-user.bat
type: issue
slug: issue-550
createdAt: '2022-12-25T13:51:14Z'
number: 550
state: closed
labels: []
author: hristo-naydenov
assignees: []
comments: 4
created_at: '2022-12-25T13:51:14Z'
closed_at: '2023-01-02T11:00:05Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/550'
---
# Issues installing requirements via webui-user.bat

**State**: closed | **Labels**: none
**Author**: hristo-naydenov | **Comments**: 4

I'm tring to install Stable Diffusion, but I'm running into some versioning issues. First I installed the latest available version of Python, which right now is 3.11.1, then I installed the latest version of pip, which right now is 22.3.1, and when I ran webui-user.bat, at some point it throws the following error:
`ERROR: Could not find a version that satisfies the requirement torch==1.12.1+cu113 (from versions: none)
ERROR: No matching distribution found for torch==1.12.1+cu113`

So then I look into this and reach the conclusion that pytorch doesn't seem to support any python version after 3.9. To quote their [documentation](https://pytorch.org/get-started/locally/)
`Currently, PyTorch on Windows only supports Python 3.7-3.9; Python 2.x is not supported.`

So then I downgrade Python to 3.8 and try to run the installation again, but then it throws this error:
`ERROR: Ignored the following versions that require a different python version: 2022 Requires-Python >=3.8,<4.0
ERROR: Could not find a version that satisfies the requirement blendmodes==2022 (from versions: 2020, 2020.1, 2020.2, 2020.2.1, 2020.2.2, 2020.3.0, 2021, 2021.1, 2021.2, 2021.3, 2021.3.1, 2021.3.2, 2021.3.3)
ERROR: No matching distribution found for blendmodes==2022`

So it appears that blendmodes 2022 is not supported any Pythonversions prior to 3.8. I'm a bit at a loss. What do I do? 

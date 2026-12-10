---
title: '"RuntimeError: Couldn''t install gfpgan." When installing webui'
type: issue
slug: issue-506
createdAt: '2022-11-25T15:29:46Z'
number: 506
state: open
labels: []
author: toptiermongoloid
assignees: []
comments: 35
created_at: '2022-11-25T15:29:46Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/506'
---
# "RuntimeError: Couldn't install gfpgan." When installing webui

**State**: open | **Labels**: none
**Author**: toptiermongoloid | **Comments**: 35

i've managed to install Pytorch successfully, but now whenever i try to install gfpgan i get this error, what does it mean?

RuntimeError: Couldn't install gfpgan. Command: "C:\Users\user\Desktop\stable-diffusion-webui\venv\Scripts\python.exe" -m pip install git+https://github.com/TencentARC/GFPGAN.git@8d2447a2d918f8eba5a4a01463fd48e45126a379 --prefer-binary Error code: 2 stdout: <empty> stderr: Usage: C:\Users\user\Desktop\stable-diffusion-webui\venv\Scripts\python.exe -m pip install [options] <requirement specifier> [package-index-options] ... C:\Users\user\Desktop\stable-diffusion-webui\venv\Scripts\python.exe -m pip install [options] -r <requirements file> [package-index-options] ... C:\Users\user\Desktop\stable-diffusion-webui\venv\Scripts\python.exe -m pip install [options] [-e] <vcs project url> ... C:\Users\user\Desktop\stable-diffusion-webui\venv\Scripts\python.exe -m pip install [options] [-e] <local project path> ... C:\Users\user\Desktop\stable-diffusion-webui\venv\Scripts\python.exe -m pip install [options] <archive url/path> ...

no such option: --prefer-binary

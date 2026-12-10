---
title: Couldn't install gfpgan
type: issue
slug: issue-418
createdAt: '2022-10-23T23:11:00Z'
number: 418
state: closed
labels: []
author: daanengel
assignees: []
comments: 0
created_at: '2022-10-23T23:11:00Z'
closed_at: '2022-10-23T23:27:39Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/418'
---
# Couldn't install gfpgan

**State**: closed | **Labels**: none
**Author**: daanengel | **Comments**: 0

venv "D:\StableDiffusion\stable-diffusion-webui\venv\Scripts\Python.exe"
Python 3.7.0 (v3.7.0:1bf9cc5093, Jun 27 2018, 04:59:51) [MSC v.1914 64 bit (AMD64)]
Commit hash: 6bd6154a92eb05c80d66df661a38f8b70cc13729
Installing gfpgan
Traceback (most recent call last):
  File "launch.py", line 205, in <module>
    prepare_enviroment()
  File "launch.py", line 154, in prepare_enviroment
    run_pip(f"install {gfpgan_package}", "gfpgan")
  File "launch.py", line 62, in run_pip
    return run(f'"{python}" -m pip {args} --prefer-binary{index_url_line}', desc=f"Installing {desc}", errdesc=f"Couldn't install {desc}")
  File "launch.py", line 33, in run
    raise RuntimeError(message)
RuntimeError: Couldn't install gfpgan.
Command: "D:\StableDiffusion\stable-diffusion-webui\venv\Scripts\python.exe" -m pip install git+https://github.com/TencentARC/GFPGAN.git@8d2447a2d918f8eba5a4a01463fd48e45126a379 --prefer-binary
Error code: 2
stdout: <empty>
stderr:
Usage:
  D:\StableDiffusion\stable-diffusion-webui\venv\Scripts\python.exe -m pip install [options] <requirement specifier> [package-index-options] ...
  D:\StableDiffusion\stable-diffusion-webui\venv\Scripts\python.exe -m pip install [options] -r <requirements file> [package-index-options] ...
  D:\StableDiffusion\stable-diffusion-webui\venv\Scripts\python.exe -m pip install [options] [-e] <vcs project url> ...
  D:\StableDiffusion\stable-diffusion-webui\venv\Scripts\python.exe -m pip install [options] [-e] <local project path> ...
  D:\StableDiffusion\stable-diffusion-webui\venv\Scripts\python.exe -m pip install [options] <archive url/path> ...

no such option: --prefer-binary


Press any key to continue . . .

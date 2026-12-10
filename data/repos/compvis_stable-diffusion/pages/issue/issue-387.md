---
title: 'failed at installing gfpgan '
type: issue
slug: issue-387
createdAt: '2022-10-15T06:04:30Z'
number: 387
state: closed
labels: []
author: semvak12
assignees: []
comments: 2
created_at: '2022-10-15T06:04:30Z'
closed_at: '2022-10-15T10:34:13Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/387'
---
# failed at installing gfpgan 

**State**: closed | **Labels**: none
**Author**: semvak12 | **Comments**: 2

venv "F:\ai2\stable-diffusion-webui\venv\Scripts\Python.exe"
Python 3.7.0 (v3.7.0:1bf9cc5093, Jun 27 2018, 04:59:51) [MSC v.1914 64 bit (AMD64)]
Commit hash: <none>
Installing gfpgan
Traceback (most recent call last):
  File "launch.py", line 168, in <module>
    prepare_enviroment()
  File "launch.py", line 124, in prepare_enviroment
    run_pip(f"install {gfpgan_package}", "gfpgan")
  File "launch.py", line 60, in run_pip
    return run(f'"{python}" -m pip {args} --prefer-binary', desc=f"Installing {desc}", errdesc=f"Couldn't install {desc}")
  File "launch.py", line 32, in run
    raise RuntimeError(message)
RuntimeError: Couldn't install gfpgan.
Command: "F:\ai2\stable-diffusion-webui\venv\Scripts\python.exe" -m pip install git+https://github.com/TencentARC/GFPGAN.git@8d2447a2d918f8eba5a4a01463fd48e45126a379 --prefer-binary
Error code: 2
stdout: <empty>
stderr:
Usage:
  F:\ai2\stable-diffusion-webui\venv\Scripts\python.exe -m pip install [options] <requirement specifier> [package-index-options] ...
  F:\ai2\stable-diffusion-webui\venv\Scripts\python.exe -m pip install [options] -r <requirements file> [package-index-options] ...
  F:\ai2\stable-diffusion-webui\venv\Scripts\python.exe -m pip install [options] [-e] <vcs project url> ...
  F:\ai2\stable-diffusion-webui\venv\Scripts\python.exe -m pip install [options] [-e] <local project path> ...
  F:\ai2\stable-diffusion-webui\venv\Scripts\python.exe -m pip install [options] <archive url/path> ...

no such option: --prefer-binary


Press any key to continue . . .



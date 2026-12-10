---
title: >-
  Can someone help me? I'm trying to install stable diffusion but I keep getting
  errors. I'm very new to this kind of thing. The folder i have these in is
  parodies, just a general folder i created for everything.
type: issue
slug: issue-556
createdAt: '2022-12-29T16:18:39Z'
number: 556
state: closed
labels: []
author: Otaruval
assignees: []
comments: 3
created_at: '2022-12-29T16:18:39Z'
closed_at: '2023-04-06T14:56:34Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/556'
---
# Can someone help me? I'm trying to install stable diffusion but I keep getting errors. I'm very new to this kind of thing. The folder i have these in is parodies, just a general folder i created for everything.

**State**: closed | **Labels**: none
**Author**: Otaruval | **Comments**: 3

venv "G:\parodies\Github\stable-diffusion-webui\venv\Scripts\Python.exe"
Python 3.10.6 (tags/v3.10.6:9c7b4bd, Aug  1 2022, 21:53:49) [MSC v.1932 64 bit (AMD64)]
Commit hash: <none>
Installing gfpgan
Traceback (most recent call last):
  File "G:\parodies\Github\stable-diffusion-webui\launch.py", line 294, in <module>
    prepare_environment()
  File "G:\parodies\Github\stable-diffusion-webui\launch.py", line 212, in prepare_environment
    run_pip(f"install {gfpgan_package}", "gfpgan")
  File "G:\parodies\Github\stable-diffusion-webui\launch.py", line 78, in run_pip
    return run(f'"{python}" -m pip {args} --prefer-binary{index_url_line}', desc=f"Installing {desc}", errdesc=f"Couldn't install {desc}")
  File "G:\parodies\Github\stable-diffusion-webui\launch.py", line 49, in run
    raise RuntimeError(message)
RuntimeError: Couldn't install gfpgan.
Command: "G:\parodies\Github\stable-diffusion-webui\venv\Scripts\python.exe" -m pip install git+https://github.com/TencentARC/GFPGAN.git@8d2447a2d918f8eba5a4a01463fd48e45126a379 --prefer-binary
Error code: 1
stdout: Collecting git+https://github.com/TencentARC/GFPGAN.git@8d2447a2d918f8eba5a4a01463fd48e45126a379
  Cloning https://github.com/TencentARC/GFPGAN.git (to revision 8d2447a2d918f8eba5a4a01463fd48e45126a379) to c:\users\fernando\appdata\local\temp\pip-req-build-evida8eq

stderr:   Running command git clone --filter=blob:none --quiet https://github.com/TencentARC/GFPGAN.git 'C:\Users\fernando\AppData\Local\Temp\pip-req-build-evida8eq'
  fatal: unable to access 'https://github.com/TencentARC/GFPGAN.git/': error setting certificate verify locations:  CAfile: G:/parodies/Github/mingw64/ssl/certs/ca-bundle.crt CApath: none
  error: subprocess-exited-with-error

  git clone --filter=blob:none --quiet https://github.com/TencentARC/GFPGAN.git 'C:\Users\fernando\AppData\Local\Temp\pip-req-build-evida8eq' did not run successfully.
  exit code: 128

  See above for output.

  note: This error originates from a subprocess, and is likely not a problem with pip.
error: subprocess-exited-with-error

git clone --filter=blob:none --quiet https://github.com/TencentARC/GFPGAN.git 'C:\Users\fernando\AppData\Local\Temp\pip-req-build-evida8eq' did not run successfully.
exit code: 128

See above for output.

note: This error originates from a subprocess, and is likely not a problem with pip.


Press any key to continue

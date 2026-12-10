---
title: 'Please help me run stable diffusion '
type: issue
slug: issue-622
createdAt: '2023-02-20T12:36:16Z'
number: 622
state: closed
labels: []
author: Alexkor2020
assignees: []
comments: 4
created_at: '2023-02-20T12:36:16Z'
closed_at: '2023-04-06T14:46:42Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/622'
---
# Please help me run stable diffusion 

**State**: closed | **Labels**: none
**Author**: Alexkor2020 | **Comments**: 4

D:\stable diffusion\stable-diffusion-webui>git pull
fatal: detected dubious ownership in repository at 'D:/stable diffusion/stable-diffusion-webui'
'D:/stable diffusion/stable-diffusion-webui' is on a file system that doesnot record ownership
To add an exception for this directory, call:

        git config --global --add safe.directory 'D:/stable diffusion/stable-diffusion-webui'

D:\stable diffusion\stable-diffusion-webui>pause
Для продолжения нажмите любую клавишу . . .
venv "D:\stable diffusion\stable-diffusion-webui\venv\Scripts\Python.exe"
Python 3.10.6 (tags/v3.10.6:9c7b4bd, Aug  1 2022, 21:53:49) [MSC v.1932 64 bit (AMD64)]
Commit hash: <none>
Traceback (most recent call last):
  File "D:\stable diffusion\stable-diffusion-webui\launch.py", line 360, in <module>
    prepare_environment()
  File "D:\stable diffusion\stable-diffusion-webui\launch.py", line 300, in prepare_environment
    git_clone(stable_diffusion_repo, repo_dir('stable-diffusion-stability-ai'), "Stable Diffusion", stable_diffusion_commit_hash)
  File "D:\stable diffusion\stable-diffusion-webui\launch.py", line 151, in git_clone
    current_hash = run(f'"{git}" -C "{dir}" rev-parse HEAD', None, f"Couldn't determine {name}'s hash: {commithash}").strip()
  File "D:\stable diffusion\stable-diffusion-webui\launch.py", line 105, in run
    raise RuntimeError(message)
RuntimeError: Couldn't determine Stable Diffusion's hash: 47b6b607fdd31875c9279cd2f4f16b92e4ea958e.
Command: "git" -C "repositories\stable-diffusion-stability-ai" rev-parse HEAD
Error code: 128
stdout: <empty>
stderr: fatal: detected dubious ownership in repository at 'D:/stable diffusion/stable-diffusion-webui/repositories/stable-diffusion-stability-ai'
'D:/stable diffusion/stable-diffusion-webui/repositories/stable-diffusion-stability-ai' is on a file system that doesnot record ownership
To add an exception for this directory, call:

        git config --global --add safe.directory 'D:/stable diffusion/stable-diffusion-webui/repositories/stable-diffusion-stability-ai'


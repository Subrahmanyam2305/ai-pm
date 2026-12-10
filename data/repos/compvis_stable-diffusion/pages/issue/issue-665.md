---
title: 'HELP me '
type: issue
slug: issue-665
createdAt: '2023-03-16T13:12:29Z'
number: 665
state: closed
labels: []
author: khawajausama
assignees: []
comments: 1
created_at: '2023-03-16T13:12:29Z'
closed_at: '2023-04-06T12:54:00Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/665'
---
# HELP me 

**State**: closed | **Labels**: none
**Author**: khawajausama | **Comments**: 1

venv "D:\Ai\stable-diffusion-webui\venv\Scripts\Python.exe"
Python 3.10.6 (tags/v3.10.6:9c7b4bd, Aug  1 2022, 21:53:49) [MSC v.1932 64 bit (AMD64)]
Commit hash: a9fed7c364061ae6efb37f797b6b522cb3cf7aa2
Traceback (most recent call last):
  File "D:\Ai\stable-diffusion-webui\launch.py", line 380, in <module>
    prepare_environment()
  File "D:\Ai\stable-diffusion-webui\launch.py", line 287, in prepare_environment
    run_python("import torch; assert torch.cuda.is_available(), 'Torch is not able to use GPU; add --skip-torch-cuda-test to COMMANDLINE_ARGS variable to disable this check'")
  File "D:\Ai\stable-diffusion-webui\launch.py", line 137, in run_python
    return run(f'"{python}" -c "{code}"', desc, errdesc)
  File "D:\Ai\stable-diffusion-webui\launch.py", line 113, in run
    raise RuntimeError(message)
RuntimeError: Error running command.
Command: "D:\Ai\stable-diffusion-webui\venv\Scripts\python.exe" -c "import torch; assert torch.cuda.is_available(), 'Torch is not able to use GPU; add --skip-torch-cuda-test to COMMANDLINE_ARGS variable to disable this check'"
Error code: 1
stdout: <empty>
stderr: Traceback (most recent call last):
  File "<string>", line 1, in <module>
AssertionError: Torch is not able to use GPU; add --skip-torch-cuda-test to COMMANDLINE_ARGS variable to disable this check

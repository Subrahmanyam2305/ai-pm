---
title: '''Torch is not able to use GPU'''
type: issue
slug: issue-541
createdAt: '2022-12-19T22:11:58Z'
number: 541
state: open
labels: []
author: eFFect7x
assignees: []
comments: 0
created_at: '2022-12-19T22:11:58Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/541'
---
# 'Torch is not able to use GPU'

**State**: open | **Labels**: none
**Author**: eFFect7x | **Comments**: 0

Hello! Tried installing Stable Diffusion on my PC locally, everything worked just fine until it was installing torch, after about 5 minutes of waiting this showed up.

_Traceback (most recent call last):
  File "C:\Stable diffusion\stable-diffusion-webui\launch.py", line 294, in <module>
    prepare_environment()
  File "C:\Stable diffusion\stable-diffusion-webui\launch.py", line 209, in prepare_environment
    run_python("import torch; assert torch.cuda.is_available(), 'Torch is not able to use GPU; add --skip-torch-cuda-test to COMMANDLINE_ARGS variable to disable this check'")
  File "C:\Stable diffusion\stable-diffusion-webui\launch.py", line 73, in run_python
    return run(f'"{python}" -c "{code}"', desc, errdesc)
  File "C:\Stable diffusion\stable-diffusion-webui\launch.py", line 49, in run
    raise RuntimeError(message)
RuntimeError: Error running command.
Command: "C:\Stable diffusion\stable-diffusion-webui\venv\Scripts\python.exe" -c "import torch; assert torch.cuda.is_available(), 'Torch is not able to use GPU; add --skip-torch-cuda-test to COMMANDLINE_ARGS variable to disable this check'"
Error code: 1
stdout: <empty>
stderr: C:\Stable diffusion\stable-diffusion-webui\venv\lib\site-packages\torch\cuda\__init__.py:83: UserWarning: CUDA initialization: CUDA driver initialization failed, you might not have a CUDA gpu. (Triggered internally at  ..\c10\cuda\CUDAFunctions.cpp:109.)
  return torch._C._cuda_getDeviceCount() > 0
Traceback (most recent call last):
  File "<string>", line 1, in <module>
AssertionError: Torch is not able to use GPU; add --skip-torch-cuda-test to COMMANDLINE_ARGS variable to disable this check_

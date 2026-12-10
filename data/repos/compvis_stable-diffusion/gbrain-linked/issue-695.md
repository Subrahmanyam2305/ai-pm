---
title: Installation error on executing webui-user.bat
type: issue
tags:
  - issue
---
# Installation error on executing webui-user.bat

**State**: open | **Labels**: none
**Author**: fpradom | **Comments**: 2

I get following error during installation 

venv "C:\Users\f_prado\stable-diffusion-webui\venv\Scripts\Python.exe"
Python 3.10.6 (tags/v3.10.6:9c7b4bd, Aug  1 2022, 21:53:49) [MSC v.1932 64 bit (AMD64)]
Commit hash: 22bcc7be428c94e9408f589966c2040187245d81
Traceback (most recent call last):
  File "C:\Users\f_prado\stable-diffusion-webui\launch.py", line 355, in <module>
    prepare_environment()
  File "C:\Users\f_prado\stable-diffusion-webui\launch.py", line 260, in prepare_environment
    run_python("import torch; assert torch.cuda.is_available(), 'Torch is not able to use GPU; add --skip-torch-cuda-test to COMMANDLINE_ARGS variable to disable this check'")
  File "C:\Users\f_prado\stable-diffusion-webui\launch.py", line 121, in run_python
    return run(f'"{python}" -c "{code}"', desc, errdesc)
  File "C:\Users\f_prado\stable-diffusion-webui\launch.py", line 97, in run
    raise RuntimeError(message)
RuntimeError: Error running command.
Command: "C:\Users\f_prado\stable-diffusion-webui\venv\Scripts\python.exe" -c "import torch; assert torch.cuda.is_available(), 'Torch is not able to use GPU; add --skip-torch-cuda-test to COMMANDLINE_ARGS variable to disable this check'"
Error code: 1
stdout: <empty>
stderr: Traceback (most recent call last):
  File "<string>", line 1, in <module>
AssertionError: Torch is not able to use GPU; add --skip-torch-cuda-test to COMMANDLINE_ARGS variable to disable this check


Presione una tecla para continuar . . .

where must i change the COMMANDLINE_ARGS to resolve the problem?

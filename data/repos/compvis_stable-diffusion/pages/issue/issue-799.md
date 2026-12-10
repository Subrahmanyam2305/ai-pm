---
title: 'New laptop, new install, new runtime error'
type: issue
slug: issue-799
createdAt: '2023-09-28T15:15:19Z'
number: 799
state: open
labels: []
author: jakaardakari
assignees: []
comments: 0
created_at: '2023-09-28T15:15:19Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/799'
---
# New laptop, new install, new runtime error

**State**: open | **Labels**: none
**Author**: jakaardakari | **Comments**: 0

So, bought a new laptop. Lenovo Legion Pro 7i with GeForce rtx 4080. Installed everything for stable diffusion as I did on my old laptop. Appeared to go well, then got the runtime error below. Tried a number of things suggested after searching the error. Added --skip-torch-cuda-test. Didn't work. Deleted venv folder and reran webui.user.dat. Didn't work. Updated my nvidia drivers. Nada. And attempted to run a suggested cmd prompt to see if my cuda environment works, which also didn't help.
<img width="867" alt="Screenshot 2023-09-28 093019" src="https://github.com/CompVis/stable-diffusion/assets/146356948/f3f6be02-20dd-43f9-84ec-c9d325913fe9">
I may have done it wrong though as I'm not super tech savvy. 

venv "D:\SD\stable-diffusion-webui\venv\Scripts\Python.exe"
Python 3.10.6 (tags/v3.10.6:9c7b4bd, Aug  1 2022, 21:53:49) [MSC v.1932 64 bit (AMD64)]
Version: v1.6.0
Commit hash: 5ef669de080814067961f28357256e8fe27544f4
Traceback (most recent call last):
  File "D:\SD\stable-diffusion-webui\launch.py", line 48, in <module>
    main()
  File "D:\SD\stable-diffusion-webui\launch.py", line 39, in main
    prepare_environment()
  File "D:\SD\stable-diffusion-webui\modules\launch_utils.py", line 356, in prepare_environment
    raise RuntimeError(
RuntimeError: Torch is not able to use GPU; add --skip-torch-cuda-test to COMMANDLINE_ARGS variable to disable this check

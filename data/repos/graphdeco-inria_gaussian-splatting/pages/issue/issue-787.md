---
title: Encountered error while generating package metadata
type: issue
slug: issue-787
createdAt: '2024-05-03T05:37:55Z'
number: 787
state: closed
labels: []
author: Gracezxw
assignees: []
comments: 3
created_at: '2024-05-03T05:37:55Z'
closed_at: '2024-05-03T13:08:34Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/787'
---
# Encountered error while generating package metadata

**State**: closed | **Labels**: none
**Author**: Gracezxw | **Comments**: 3

After running `conda env create --file environment.yml`, I encountered error while generating package metadata. Detailed information is as follows:
````
Pip subprocess output:                                                                                                            
Processing ./submodules/diff-gaussian-rasterization                                                                               
  Preparing metadata (setup.py): started                                                                                          
  Preparing metadata (setup.py): finished with status 'error'                                                                     
                                                                                                                                  
Pip subprocess error:                                                                                                             
  error: subprocess-exited-with-error                                                                                             
                                                                                                                                  
  × python setup.py egg_info did not run successfully.                                                                            
  │ exit code: 1                                                                                                                  
  ╰─> [8 lines of output]                                                                                                         
      Traceback (most recent call last):                                                                                          
        File "<string>", line 36, in <module>                                                                                     
        File "<pip-setuptools-caller>", line 34, in <module>                                                                      
        File "/mnt/cvda/zhangxiaowei/gaussian-splatting/submodules/diff-gaussian-rasterization/setup.py", line 13, in <module>
          from torch.utils.cpp_extension import CUDAExtension, BuildExtension
        File "/home/zhangxiaowei/anaconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/__init__.py", line 202, in <module>
          from torch._C import *  # noqa: F403
      ImportError: /home/zhangxiaowei/anaconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/lib/libtorch_cpu.so: undefined symbol: iJIT_NotifyEvent
      [end of output]
  
  note: This error originates from a subprocess, and is likely not a problem with pip.
error: metadata-generation-failed

× Encountered error while generating package metadata.
╰─> See above for output.

note: This is an issue with the package mentioned above, not pip.
hint: See above for details.

failed

CondaEnvException: Pip failed
````

Then I followed #332 and tried `pip install submodules/diff-gaussian-rasterization` instead. But similar errors occurred:
````
Processing ./submodules/diff-gaussian-rasterization
  Preparing metadata (setup.py) ... error
  error: subprocess-exited-with-error
  
  × python setup.py egg_info did not run successfully.
  │ exit code: 1
  ╰─> [8 lines of output]
      Traceback (most recent call last):
        File "<string>", line 36, in <module>
        File "<pip-setuptools-caller>", line 34, in <module>
        File "/mnt/cvda/zhangxiaowei/gaussian-splatting/submodules/diff-gaussian-rasterization/setup.py", line 13, in <module>
          from torch.utils.cpp_extension import CUDAExtension, BuildExtension
        File "/home/zhangxiaowei/anaconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/__init__.py", line 218, in <module>
          from torch._C import *  # noqa: F403
      ImportError: /home/zhangxiaowei/anaconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/lib/libtorch_cpu.so: undefined symbol: iJIT_NotifyEvent
      [end of output]
  
  note: This error originates from a subprocess, and is likely not a problem with pip.
error: metadata-generation-failed

× Encountered error while generating package metadata.
╰─> See above for output.

note: This is an issue with the package mentioned above, not pip.
hint: See above for details.
````

What's wrong? How to solve it?

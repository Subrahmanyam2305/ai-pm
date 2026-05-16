---
title: Pip subprocess error at local setup step
type: issue
slug: issue-520
createdAt: '2023-12-04T22:54:37Z'
number: 520
state: open
labels: []
author: Em-2800
assignees: []
comments: 7
created_at: '2023-12-04T22:54:37Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/520'
---
# Pip subprocess error at local setup step

**State**: open | **Labels**: none
**Author**: Em-2800 | **Comments**: 7

Hi everyone,

I've run into an error that I'm not sure how to fix. The error arises when I try and execute the "conda env create --file environment.yml" line. I'm executing it within Anaconda Prompt. Here is the output I get from executing that line:

```
Channels:
 - pytorch
 - conda-forge
 - defaults
Platform: win-64
Collecting package metadata (repodata.json): done
Solving environment: done

Downloading and Extracting Packages:

Preparing transaction: done
Verifying transaction: done
Executing transaction: \ "By downloading and using the CUDA Toolkit conda packages, you accept the terms and conditions o 
done
Installing pip dependencies: / Ran pip subprocess with arguments:
['C:\\Users\\emmet\\anaconda3\\envs\\gaussian_splatting\\python.exe', '-m', 'pip', 'install', '-U', '-r', 'C:\\Users\\emm]
Pip subprocess output:
Processing c:\users\emmet\gaussian-splatting\submodules\diff-gaussian-rasterization
  Preparing metadata (setup.py): started
  Preparing metadata (setup.py): finished with status 'error'

Pip subprocess error:
  error: subprocess-exited-with-error

  × python setup.py egg_info did not run successfully.
  │ exit code: 1
  ╰─> [12 lines of output]
      Traceback (most recent call last):
        File "<string>", line 36, in <module>
        File "<pip-setuptools-caller>", line 34, in <module>
        File "C:\Users\emmet\gaussian-splatting\submodules\diff-gaussian-rasterization\setup.py", line 29, in <module>
          extra_compile_args={"nvcc": ["-I" + os.path.join(os.path.dirname(os.path.abspath(__file__)), "third_party/glm/")
        File "C:\Users\emmet\anaconda3\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 983,n
          library_dirs += library_paths(cuda=True)
        File "C:\Users\emmet\anaconda3\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 1105s
          paths.append(_join_cuda_home(lib_dir))
        File "C:\Users\emmet\anaconda3\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 2125e
          raise EnvironmentError('CUDA_HOME environment variable is not set. '
      OSError: CUDA_HOME environment variable is not set. Please set it to your CUDA install root.
      [end of output]

  note: This error originates from a subprocess, and is likely not a problem with pip.
error: metadata-generation-failed

× Encountered error while generating package metadata.
╰─> See above for output.

note: This is an issue with the package mentioned above, not pip.
hint: See above for details.

failed

CondaEnvException: Pip failed
```

I was able to find others experiencing issues with this step in the "Pip Dependencies fail to install" #146 isssue but it appears that no one on that thread was having the same error that I was. I feel like it's worth mentioning that I'm running VS Community 2023 and not VS 2019 as this might be a source of error. Any help or insights would be greatly appreciated, thanks in advance! 

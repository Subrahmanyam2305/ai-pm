---
title: Access Denied WinError 5 while building submodules
type: issue
slug: issue-634
createdAt: '2024-01-25T18:23:16Z'
number: 634
state: closed
labels: []
author: Type-Here
assignees: []
comments: 3
created_at: '2024-01-25T18:23:16Z'
closed_at: '2024-02-07T01:54:51Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/634'
---
# Access Denied WinError 5 while building submodules

**State**: closed | **Labels**: none
**Author**: Type-Here | **Comments**: 3

Hi, I'm trying to setting up Gaussian Splatting following the tutorial in this repo and Stephens' one.
I'm on a Windows 11 Machine using Anaconda with Python 3.7. This PC is shared among other users in lab so I can't change some settings but I've got Admin Privileges.

I'm stuck while building the submodules (diff-gaussian-rasterization and simple-knn). I know the order is important but I think I followed instruction quite correctly.
CUDA v11.7 is installed and all c++/python/conda packages should be compatible.

What I've already tried following suggestions among issues here and internet researches:

Commands run:
- Tried Anaconda  Prompt -> Open as Admin -> pip install / conda update env with environment.yml didn't work.
- `pip install submodules\diff-guassian-rasterization --user` gives same error
- `pip wheel . -w dist` (inside appropriate subdirectory) same error

What I also did:
- `pip install cmake wheel setuptools`
- `conda install vs2019_win-x64`
- `conda install cudatoolkit=11.7`
- `pip install torch==1.13.1+cu117 torchvision==0.14.1+cu117 torchaudio==0.13.1 -f  https://download.pytorch.org/whl/torch_stable.html` (for me, this solved 'No CUDA runtime found 'Error before)
- Setup several env variables (for CUDA ecc.) on Path among which:
    - C:\Program Files (x86)\Microsoft Visual Studio\2019\Community\VC\Tools\MSVC\14.29.30133\bin\Hostx64\x64 
    - C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.7\
    - Added also env CUDA_PATH with same path as value as above.

- VS Studio 2019 is already installed (also 2022 but 2019 should be used)
- Added VS Tools and Optional Components for C/C++
- Already checked for Privileges in Properties -> Securitiy
- Already removed Read-Only to all repo directory and subdirectories.
- Restarted several times.
- Completely reinstalled the environment.
- Other things I don't recall.

I keep getting this error of Access Denied (WinError 5).
Any ideas?

```
Preparing metadata (setup.py) ... done
Building wheels for collected packages: diff-gaussian-rasterization
  Building wheel for diff-gaussian-rasterization (setup.py) ... error
  error: subprocess-exited-with-error

  × python setup.py bdist_wheel did not run successfully.
  │ exit code: 1
  ╰─> [5 lines of output]
      running bdist_wheel
      running build
      running build_py
      running build_ext
      error: [WinError 5] Accesso negato
      [end of output]

  note: This error originates from a subprocess, and is likely not a problem with pip.
  ERROR: Failed building wheel for diff-gaussian-rasterization
  Running setup.py clean for diff-gaussian-rasterization
Failed to build diff-gaussian-rasterization
Installing collected packages: diff-gaussian-rasterization
  Running setup.py install for diff-gaussian-rasterization ... error
  error: subprocess-exited-with-error

  × Running setup.py install for diff-gaussian-rasterization did not run successfully.
  │ exit code: 1
  ╰─> [22 lines of output]
      running install
      C:\Users\CasaLabDell2\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\cmd.py:66: SetuptoolsDeprecationWarning: setup.py install is deprecated.
      !!

              ********************************************************************************
              Please avoid running ``setup.py`` directly.
              Instead, use pypa/build, pypa/installer or other
              standards-based tools.

              See https://blog.ganssle.io/articles/2021/10/setup-py-deprecated.html for details.
              ********************************************************************************

      !!
        self.initialize_options()
      running build
      running build_py
      creating build
      creating build\lib.win-amd64-cpython-37
      creating build\lib.win-amd64-cpython-37\diff_gaussian_rasterization
      copying diff_gaussian_rasterization\__init__.py -> build\lib.win-amd64-cpython-37\diff_gaussian_rasterization
      running build_ext
      error: [WinError 5] Accesso negato
      [end of output]

  note: This error originates from a subprocess, and is likely not a problem with pip.
error: legacy-install-failure

× Encountered error while trying to install package.
╰─> diff-gaussian-rasterization

note: This is an issue with the package mentioned above, not pip.
hint: See above for output from the failure.
```


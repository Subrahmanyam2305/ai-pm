---
title: Successfully installed on Windows 11 with Nvidia RTX 5090 + CUDA 12.8
type: issue
slug: issue-1215
createdAt: '2025-04-28T16:50:51Z'
number: 1215
state: open
labels: []
author: DebbyX3
assignees: []
comments: 12
created_at: '2025-04-28T16:50:51Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1215'
---
# Successfully installed on Windows 11 with Nvidia RTX 5090 + CUDA 12.8

**State**: open | **Labels**: none
**Author**: DebbyX3 | **Comments**: 12

I managed to successfully make Gaussian Splatting work on **Windows 11** (probably also 10) with **Nvidia RTX 5090 + CUDA 12.8**, but in general it might work for series 50xx, so also 5080
The process is not straight-forward and could possibly be simplified, so feel free to comment.

This is my full detailed process - it's long but detailed

### CUDA Toolkit 12.8 Install

- Check in terminal if you already have a previous version of CUDA Toolkit installed,  `nvcc --version`
- In any case, install CUDA Toolkit 12.8 on your system [here](https://developer.nvidia.com/cuda-downloads) 
   - If you had a previous version, you need to update your environment variables to make 12.8 the current version
   - As explained [here](https://github.com/bycloudai/SwapCudaVersionWindows):
      - Open env. variables
      - In System vars, change/create the env var `CUDA_PATH` with value pointing to the CUDA Toolkit 12.8 install folder, e.g. `C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v12.8`
      - In System vars, create a new var called `CUDA_PATH_V12_8` with the same value said above (CUDA 12.8 folder)
      - In System vars, move the two entries referring to CUDA 12.8 to the top of the list. In my case, they are `C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v12.8\libnvvp` and `C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v12.8\bin`.
      - In my case the above entries did not exist, so I had to create them
  - Close all terminals, reopen one and check your nvcc version again: `nvcc --version`
  - If successfull, the version now should be 12.8

### GS repository

- Clone repo: `git clone https://github.com/graphdeco-inria/gaussian-splatting --recursive`
- From #923 , I edited `submodules/simple-knn/simple-knn.cu` to include float.h: `#include <float.h>`. I did not have to make the other changes listed
- There are some part of the process that needs to be done manually, so I skipped installation using a .env file. 
- Using Anaconda for the rest of the process:
  - `conda create -n "gaussian-splatting" python=3.9 ipython` (python 3.9 is the minimum required version for torch here)
  - `conda activate gaussian-splatting`
- Below, the list and version of packages (some of them inspired by #923), and the commands to manually install them
   - `cuda-toolkit=12.4` install: `conda install -c nvidia cuda-toolkit=12.4`
   - `plyfile` install: `conda install -c conda-forge plyfile`
   - `tqdm` install: `conda install tqdm`
   - `torch`, `torchvision`, `torchaudio`, install: `pip3 install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu128` (you can also specify the versions: `pip install torch==2.7.1 torchvision==0.22.1 torchaudio==2.7.1 --index-url https://download.pytorch.org/whl/cu128`)
   - `opencv-python`, install: `pip install opencv-python`
   - `joblib`, install: `pip install joblib`
- Before installing submodules, follow this guide I wrote [here](https://github.com/graphdeco-inria/gaussian-splatting/issues/833#issuecomment-2627463581) in issue #833, otherwise wheel will fail because it can't find VS19 Build Tools
- Finally, install submodules:
   - `cd` to cloned folder
   - `submodules/diff-gaussian-rasterization`, install: `pip install submodules/diff-gaussian-rasterization`
   - `submodules/simple-knn`, install: `pip install submodules/simple-knn`
   - `submodules/fused-ssim`, install: `pip install submodules/fused-ssim`

**Finished!**

_________________


#### Note
In my process, when I tried to execute train.py I encountered this error: 

```
OMP: Error #15: Initializing libiomp5md.dll, but found mk2iomp5md.dll already initialized.

OMP: Hint: This means that multiple copies of the OpenMP runtime have been linked into the program. That is dangerous, since it can degrade performance or cause incorrect results. The best thing to do is to ensure that only a single OpenMP runtime is linked into the process, e.g. by avoiding static linking of the OpenMP runtime in any library. As an unsafe, unsupported, undocumented workaround you can set the environment variable KMP_DUPLICATE_LIB_OK=TRUE to allow the program to continue to execute, but that may cause crashes or silently produce incorrect results. For more information, please see http://www.intel.com/software/products/support/.
```

To solve this:
- Go to your anaconda3/miniconda3 user folder. In my case: `C:\Users\User\miniconda3`
- Go to `envs/YourEnvName\Library\bin` folder
- Delete `libiomp5md.dll`

_________________

Feel free to comment if you have improvements!

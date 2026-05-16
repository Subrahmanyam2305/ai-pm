---
title: 'bdist_wheel did not run successfully.  A Possible Solution '
type: issue
slug: issue-954
createdAt: '2024-08-29T02:03:09Z'
number: 954
state: open
labels: []
author: RJ1227
assignees: []
comments: 1
created_at: '2024-08-29T02:03:09Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/954'
---
# bdist_wheel did not run successfully.  A Possible Solution 

**State**: open | **Labels**: none
**Author**: RJ1227 | **Comments**: 1

              I solved the issue for Windows. First, download Visual Studio 2022 with the following configuration.
![WhatsApp Image 2024-08-12 at 14 54 14_5ce65819](https://github.com/user-attachments/assets/5f0b224b-a16e-49ff-b915-18eb809c851b)
Please, make sure that you have already installed colmap and ffmpeg and added them to your environment variable path.

You also need to install the Cuda toolkit; I used Cuda 12.1 for mine. Additionally, add C:\Program Files\Microsoft Visual Studio\2022\Community\VC\Tools\MSVC\14.29.30133\bin\HostX64\x64 to your path in the environment variable.

Next, go to notepad, run it as an administrator, and open the file "yourcudatoolkitdir\CUDA\v12.1\include\crt\host_config.h". Then, replace the code:

#if _MSC_VER < 1910 || _MSC_VER >= 1910

#error -- unsupported Microsoft Visual Studio version! Only the versions between 2017 and 2022 (inclusive) are supported! The nvcc flag '-allow-unsupported-compiler' can be used to override this version check; however, using an unsupported host compiler may cause compilation failure or incorrect run time execution. Use at your own risk.

#elif _MSC_VER >= 1910 && _MSC_VER < 1910

with:

#if _MSC_VER < 1910 || _MSC_VER >= 2940

#error -- unsupported Microsoft Visual Studio version! Only the versions between 2017 and 2022 (inclusive) are supported! The nvcc flag '-allow-unsupported-compiler' can be used to override this version check; however, using an unsupported host compiler may cause compilation failure or incorrect run time execution. Use at your own risk.

#elif _MSC_VER >= 1910 && _MSC_VER < 1910

Save the file.

You'll also need to make changes in the environment.yml for Cuda 12.1. Here is an example of a yml file:

name: gaussian_splatting
channels:
  - pytorch
  - conda-forge
  - defaults
  - nvidia
dependencies:
  - cuda-toolkit=12.1
  - plyfile
  - python=3.8
  - pip=22.3.1
  - pytorch=2.3.1
  - torchaudio=2.3.1
  - torchvision=0.18.1
  - pytorch-cuda=12.1
  - tqdm
  - pip:
    - submodules/diff-gaussian-rasterization
    - submodules/simple-knn

Now, follow the installation instructions as before, and it should work.

_Originally posted by @RJ1227 in https://github.com/graphdeco-inria/gaussian-splatting/issues/926#issuecomment-2286480074_
            

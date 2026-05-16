---
title: Error installation of diff-gaussian-rasterization and found solution
type: issue
slug: issue-332
createdAt: '2023-10-17T16:49:03Z'
number: 332
state: open
labels: []
author: gamug94
assignees: []
comments: 35
created_at: '2023-10-17T16:49:03Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/332'
---
# Error installation of diff-gaussian-rasterization and found solution

**State**: open | **Labels**: none
**Author**: gamug94 | **Comments**: 35

I followed the README and the video at https://www.youtube.com/watch?v=UXtuigy_wYc but i fell in a slump for a few hours due to persistent errors in installing as suggested.
As many others pointed out when running the command 
`conda env create --file environment.yml`
I ran into several errors  related to the diff-gaussian-rasterization such as module not found or errors in building the wheel when trying alternatives.
After many hours trying to figure them out and looking online I found these two comments 1) [#317](https://github.com/graphdeco-inria/gaussian-splatting/issues/317#issue-1939696741)by [ishipachev](https://github.com/ishipachev) and 2) as a [reply to #297](https://github.com/graphdeco-inria/gaussian-splatting/issues/297#issuecomment-1753921575) by [wgcban](https://github.com/wgcban) which combined gave me part of the solution to my problem. 
Since it may help others in the same situation I am posting the solution that I found as follows:

PREPARATION (Windows11 with rtx3090)
installed git (as readme)
installed conda (as readme)
installed visual studio 2019 community (selecting the "Desktop Development with C++")
_**installed Cuda toolkit v.11.7** from [the Nvidia website](nvidahttps://developer.nvidia.com/cuda-11-7-0-download-archive?target_os=Windows&target_arch=x86_64&target_version=11&target_type=exe_local)_
installed COLMAP (as readme)
installed ImageMagik (as readme)
installed FFMPEG (as readme)

I git cloned the gaussian-splatting repository to a location of choice by opening cmd to the folder that I wanted to use 
then ran
`git clone https://github.com/graphdeco-inria/gaussian-splatting --recursive`

CONDA ENVIRONMENT
I created the environment in conda using:
`conda create -n gaussian_splatting python=3.7`
activated the environment 
`conda activate gaussian_splatting`
I then installed the dependencies step by step
`conda install pytorch==1.13.1 torchvision==0.14.1 torchaudio==0.13.1 pytorch-cuda=11.7 -c pytorch -c nvidia`
I changed directory to the directory where I cloned the repository with cd
then I ran
`pip install submodules/diff-gaussian-rasterization`
and
`pip install submodules/simple-knn`
also I had to install manually the plyfile with
`pip install plyfile`
and tqdm with
`pip install tqdm`

And that's it. I could keep on following the tutorial and avoid the error when running python train.py
P.S. do not run the `conda env create --file environment.yml` or it breaks

I believe that the reason is as [ishipachev](https://github.com/ishipachev) pointed out in his post that the environment.yml using cudatoolkit=11.6 along with cudatoolkit v11.8 could be the source of the errors and should be made more clear in the readme or tutorial which version of each dependency is needed. (But since other people are running it without problem, it may be fine and "only a few users' problem IDK")
I am new to this so please take my advice with a pinch of salt.

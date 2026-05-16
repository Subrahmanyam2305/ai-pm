---
title: >-
  Mismatch between cuda version in documentation and actual cuda in environment
  file (and possible solution to that)
type: issue
slug: issue-317
createdAt: '2023-10-12T10:33:22Z'
number: 317
state: open
labels: []
author: ishipachev
assignees: []
comments: 6
created_at: '2023-10-12T10:33:22Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/317'
---
# Mismatch between cuda version in documentation and actual cuda in environment file (and possible solution to that)

**State**: open | **Labels**: none
**Author**: ishipachev | **Comments**: 6

Before I've figured it out I had issues with building submodules with pip. 
Windows 10. 
Using environment.yaml file, doing all steps as they were written in README.

I've tried to understand what was the problem and figured out that environment.yml file constains
`  - cudatoolkit=11.6
`
But in README.md you can actually have it written as 
`CUDA SDK 11 for PyTorch extensions, install after Visual Studio (we used 11.8, known issues with 11.6)
`
It feels like it recommends to install 11.8, but actual dependency is different. And you may end up having CUDA 11.8 installed globally but cudatoolkit=11.6 inside conda environment.

Another problem here is that you can't just have cudatoolkit=11.8 installed inside conda environment. [Here](https://pytorch.org/get-started/previous-versions/) in the list of packages you just don't have it build next to the right pytorch version.

My solution to get cuda=11.7 which is available for pytorch versions < 2.0 (not like cuda 11.8) have it build was installing all dependencies step by step using this command:
`conda install pytorch==1.13.1 torchvision==0.14.1 torchaudio==0.13.1 pytorch-cuda=11.7 -c pytorch -c nvidia
`
After installing cuda 11.7 on the system level. (remember, Visual Studio has to be installed already).

Don't forget to check if you actually have a properly installed pytorch with cuda:

```
(gs) c:\dev\gaussian-splatting>python
>>> import torch
>>> torch.cuda.is_available()
True
```

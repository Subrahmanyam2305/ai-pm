---
title: Just an advice about the install requirements
type: issue
slug: issue-406
createdAt: '2023-10-30T02:14:25Z'
number: 406
state: closed
labels: []
author: StarsTesla
assignees: []
comments: 7
created_at: '2023-10-30T02:14:25Z'
closed_at: '2024-08-06T02:15:26Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/406'
---
# Just an advice about the install requirements

**State**: closed | **Labels**: none
**Author**: StarsTesla | **Comments**: 7

Hi, there, I tried the install env of conda, and I found I cannot install normally by just run 
```bash
conda env create --file environment.yml
```
At first, I thought it was the version is not compatable with my version of CUDA (yours in file is 11.6, and Mine is 11.7 in system), So I changed the file to 11.7 and torch for 1.13.1 and etc. 
Then I get the error like “”NO RUNTIME CUDA in /usr/local/cuda-11.7" ; I believe most people have met this problem.

So, I change the procedure, I create a conda env firstly of python 3.9 , install the torch of 1.13.1 of cuda 11.7 version, then I install the other package respectly, finally, I install the submodules, every thing works fine on my computers.

Here is my commands:
```bash
conda create -n gs python=3.9
conda actiavte gs
conda install pytorch==1.13.1 torchvision==0.14.1 torchaudio==0.13.1 pytorch-cuda=11.7 -c pytorch -c nvidia
pip install plyfile tqdm
cd THEDIROF3DGS
cd submodules/
cd diff-gaussian-rasterization/
pip install .
cd ../simple-knn
pip install .
```

Just an advice for who have met the same problem.

---
title: Trying to understand the installation instructions
type: issue
slug: issue-673
createdAt: '2024-02-26T01:22:53Z'
number: 673
state: open
labels: []
author: KansaiUser
assignees: []
comments: 2
created_at: '2024-02-26T01:22:53Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/673'
---
# Trying to understand the installation instructions

**State**: open | **Labels**: none
**Author**: KansaiUser | **Comments**: 2

In the readme it says to use

```
conda env create --file environment.yml
```
to create a new environment where the yml indicates

```
name: gaussian_splatting
channels:
  - pytorch
  - conda-forge
  - defaults
dependencies:
  - cudatoolkit=11.6
  - plyfile=0.8.1
  - python=3.7.13
  - pip=22.3.1
  - pytorch=1.12.1
  - torchaudio=0.12.1
  - torchvision=0.13.1
  - tqdm
  - pip:
    - submodules/diff-gaussian-rasterization
    - submodules/simple-knn
    ```

However after that the readme says

> Please note that this process assumes that you have CUDA SDK 11 installed, not 12.

I thought that the conda environment is the one that will have the cudatoolkit installed...so why the need to have it outside of it too?

Currently I am thinking to install and try the optimizer on a ubuntu 22 machine with no cudatoolkit installed (but with nvidia drivers 535.154.05 installed)

What would I need to do this?

Also can docker be useful for this? I have a docker image where the cudatoolkit is installed...




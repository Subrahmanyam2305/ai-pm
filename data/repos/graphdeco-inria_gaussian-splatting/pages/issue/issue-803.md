---
title: 'ImportError: DLL load failed while importing _C:'
type: issue
slug: issue-803
createdAt: '2024-05-11T05:42:49Z'
number: 803
state: open
labels: []
author: lllllyzer
assignees: []
comments: 5
created_at: '2024-05-11T05:42:49Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/803'
---
# ImportError: DLL load failed while importing _C:

**State**: open | **Labels**: none
**Author**: lllllyzer | **Comments**: 5

I encountered this issue while running the model, and this is my runtime interface：

(3DGS) PS E:\lyz\3D-GS> python train.py -s data -m output/240511/ --iterations 8000
Traceback (most recent call last):
  File "E:\lyz\3D-GS\train.py", line 16, in <module>
    from gaussian_renderer import render, network_gui
  File "E:\lyz\3D-GS\gaussian_renderer\__init__.py", line 14, in <module>
    from diff_gaussian_rasterization import GaussianRasterizationSettings, GaussianRasterizer
  File "C:\Users\new\.conda\envs\3DGS\lib\site-packages\diff_gaussian_rasterization\__init__.py", line 15, in <module>
    from . import _C
ImportError: DLL load failed while importing _C: 找不到指定的模块。

The environment configured for 3D-GS is as follows:

git clone https://github.com/graphdeco-inria/gaussian-splatting --recursive
cd gaussian-splatting
conda create -n gaussian_splatting python=3.10
conda activate gaussian_splatting
conda install -c conda-forge vs2022_win-64
pip3 install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu121
SET DISTUTILS_USE_SDK=1
pip install submodules\diff-gaussian-rasterization
pip install submodules\simple-knn
pip install plyfile
pip install tqdm


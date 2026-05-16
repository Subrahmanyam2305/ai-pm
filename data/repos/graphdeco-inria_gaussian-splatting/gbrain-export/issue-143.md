---
title: discussions about environment.yml
type: issue
tags:
  - issue
---
# discussions about environment.yml

**State**: closed | **Labels**: none
**Author**: Yang-Xijie | **Comments**: 4

This is more like a note, instead of an issue.

- `torchaudio` is an unnecessary package that can be removed from `environment.yml`.
- `cudatoolkit` will be automatically installed when installing PyTorch. So `cudatoolkit` can be removed from `environment.yml`.
- Installing PyTorch using conda might cause error like "libcublas.so.11: undefined symbol: cublasLtGetStatusString, version libcublasLt.so.11" when installing submodules (diff-gaussian-rasterization and simple-knn).
    - Users can manually run `pip install nvidia-cublas-cu11` and `pip install -e submodules/diff-gaussian-rasterization && pip install -e submodules/simple-knn` after creating the new conda environment to install submodules.
    - Installing PyTorch using pip (`pip install torch torchvision`) will automatically install `nvidia-cublas-cu11`.
- Using packages with the latest version meets no error when running `train.py` and `render.py`. Will it be better to remove the version restrictions in `environment.yml`?
    - Tested with python 3.11.4, pip 23.2.1, torch 2.0.1, torchvision 0.15.2, tqdm 4.66.1, plyfile 1.0.1.

And the equivalent commands to create the environment are:

```sh
conda create -y -n gs python pip
conda activate gs

pip install torch torchvision
pip install -e submodules/diff-gaussian-rasterization
pip install -e submodules/simple-knn
pip install tqdm plyfile
```




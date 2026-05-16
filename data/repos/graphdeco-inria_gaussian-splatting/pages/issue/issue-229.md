---
title: Conda error prevents installation
type: issue
slug: issue-229
createdAt: '2023-09-23T16:10:41Z'
number: 229
state: open
labels: []
author: riam528
assignees: []
comments: 6
created_at: '2023-09-23T16:10:41Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/229'
---
# Conda error prevents installation

**State**: open | **Labels**: none
**Author**: riam528 | **Comments**: 6

So I tried installing this software with
`conda env create --file environment.yml`

but it returns
```
in _check_cuda_version
          raise RuntimeError(CUDA_MISMATCH_MESSAGE.format(cuda_str_version, torch.version.cuda))
      RuntimeError:
      The detected CUDA version (12.2) mismatches the version that was used to compile
      PyTorch (11.6). Please make sure to use the same CUDA versions.

```

Cuda 12.2 installed on the OS level, but isn't Conda supposed to be completely separate from the OS packages?

Modifying the environment.yml to get the latest cuda (no idea if those other version numbers are ideal, just tried to list recent ones):
```
dependencies:
  - cudatoolkit=12.2
  - plyfile=0.8.1
  - python=3.11.5
  - pip=23.2.1
  - pytorch=2.0.1
  - torchaudio=0.12.1
  - torchvision=0.15.2
  - tqdm
```

only results in 

```
Solving environment: failed

ResolvePackageNotFound: 
  - cudatoolkit=12.2

```

So there seems to be no way to install it without removing the cuda 12.2?
Can somebody please tell me how to solve this?

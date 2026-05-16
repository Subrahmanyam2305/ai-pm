---
title: conda create env error (LibMambaUnsatisfiableError)
type: issue
tags:
  - issue
---
# conda create env error (LibMambaUnsatisfiableError)

**State**: closed | **Labels**: none
**Author**: MasahiroOgawa | **Comments**: 2

## Error Description
cannot create conda environment

## command which resulted in error
```$ conda env create --file environment.yml```

## error message
```
LibMambaUnsatisfiableError: Encountered problems while solving:
  - package python-3.7.13-haa1d7c7_1 is excluded by strict repo priority
```
  
## my environment
ASUS TUF laptop
```
$ nvidia-smi -L
GPU 0: NVIDIA GeForce RTX 3070 Laptop GPU (UUID: GPU-bea0fbbc-8d18-9848-6bc4-97a86898cb55)

$ nvcc --version
nvcc: NVIDIA (R) Cuda compiler driver
Copyright (c) 2005-2022 NVIDIA Corporation
Built on Wed_Sep_21_10:33:58_PDT_2022
Cuda compilation tools, release 11.8, V11.8.89
Build cuda_11.8.r11.8/compiler.31833905_0
```

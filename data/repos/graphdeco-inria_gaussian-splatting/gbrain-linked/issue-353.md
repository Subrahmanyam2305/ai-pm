---
title: InvalidArchiveError
type: issue
tags:
  - issue
---
# InvalidArchiveError

**State**: closed | **Labels**: none
**Author**: MannyCF-git | **Comments**: 1

When creating the conda environment, 

     > conda env create --file environment.yml

I get the following error -

InvalidArchiveError("Error with archive D:\\Projects\\3DGaussianSplatting\\gaussian-splatting\\diff-gaussian-rasterization-main\\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0.tar.bz2.  You probably need to delete and re-download or re-create this file.  Message was:\n\nfailed with error: [Errno 2] No such file or directory: 'D:\\\\Projects\\\\3DGaussianSplatting\\\\gaussian-splatting\\\\diff-gaussian-rasterization-main\\\\pytorch-1.12.1-py3.7_cuda11.6_cudnn8_0\\\\Lib\\\\site-packages\\\\caffe2\\\\python\\\\serialized_test\\\\data\\\\operator_test\\\\learning_rate_adaption_op_test.test_learning_rate_adaption_op_normalization.zip'")

I've checked and the pytorch-1.12.1....tar.bz2 file is there
as well as the "missing file" =  ..._normalization.zip

It looks like I have these extra backslashes that are causing a path problem (D:\\Projects\\3DGaussianSplatting\\......  Does anyone know what could be causing this?  Thank you in advance.

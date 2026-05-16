---
title: 'Question about the result of: dSigma_dM = 2 * M'
type: issue
tags:
  - issue
---
# Question about the result of: dSigma_dM = 2 * M

**State**: closed | **Labels**: none
**Author**: yyzzyy78 | **Comments**: 3

Hi, I don't understand the result of dSigma_dM = 2 * M.
https://github.com/graphdeco-inria/diff-gaussian-rasterization/blob/59f5f77e3ddbac3ed9db93ec2cfe99ed6c5d121d/cuda_rasterizer/backward.cu#L315

I know the M=R@S, and the covariance matrix Sigma=M@transpose(M), but Sigma is a [3,3] matrix, and M is a matrix of [3,3] too. Maybe the result of dSigma_dM has the shape of [9,9]?
I understand the covariance matrix is symmetric, but I don't know the influence on dSigma_dM.

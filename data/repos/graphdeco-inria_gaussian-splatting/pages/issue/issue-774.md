---
title: 'Question about the result of: dSigma_dM = 2 * M'
type: issue
slug: issue-774
createdAt: '2024-04-25T16:43:16Z'
number: 774
state: closed
labels: []
author: yyzzyy78
assignees: []
comments: 3
created_at: '2024-04-25T16:43:16Z'
closed_at: '2024-04-29T14:38:42Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/774'
---
# Question about the result of: dSigma_dM = 2 * M

**State**: closed | **Labels**: none
**Author**: yyzzyy78 | **Comments**: 3

Hi, I don't understand the result of dSigma_dM = 2 * M.
https://github.com/graphdeco-inria/diff-gaussian-rasterization/blob/59f5f77e3ddbac3ed9db93ec2cfe99ed6c5d121d/cuda_rasterizer/backward.cu#L315

I know the M=R@S, and the covariance matrix Sigma=M@transpose(M), but Sigma is a [3,3] matrix, and M is a matrix of [3,3] too. Maybe the result of dSigma_dM has the shape of [9,9]?
I understand the covariance matrix is symmetric, but I don't know the influence on dSigma_dM.

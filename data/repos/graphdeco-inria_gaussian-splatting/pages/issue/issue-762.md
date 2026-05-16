---
title: Question about 3D covariance matrix calculation
type: issue
slug: issue-762
createdAt: '2024-04-17T13:32:48Z'
number: 762
state: closed
labels: []
author: longtermgoals
assignees: []
comments: 6
created_at: '2024-04-17T13:32:48Z'
closed_at: '2024-04-21T14:58:11Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/762'
---
# Question about 3D covariance matrix calculation

**State**: closed | **Labels**: none
**Author**: longtermgoals | **Comments**: 6

Hi everyone!

Amazing work, first of all, thanks for sharing this with the rest of the world!

Although I have been wondering about the implementation to calculate 3D covariance matrix using scaling and rotation matrix, code shown below (cuda_rasterizer/foward.cu in diff-gaussian-rasterization)

`
glm::mat3 M = S * R;

// Compute 3D world covariance matrix Sigma
glm::mat3 Sigma = glm::transpose(M) * M;
`

As eq (6) in the paper, covariance matrix Sigma should equal to:

Sigma = R S S^T R^T

But why in the implementation it is calculated as:

M = S * R

Sigma = M^T * M

and why this works as well.

Thank you guys so much in advance!


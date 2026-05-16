---
title: '[question] the difference between the paper and the code'
type: issue
slug: issue-562
createdAt: '2023-12-19T07:55:53Z'
number: 562
state: closed
labels: []
author: democheng
assignees: []
comments: 3
created_at: '2023-12-19T07:55:53Z'
closed_at: '2024-01-08T09:53:35Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/562'
---
# [question] the difference between the paper and the code

**State**: closed | **Labels**: none
**Author**: democheng | **Comments**: 3

Thank you for your excellent paper and open source code.
I find the difference between the paper and the code: 
as shown in alg1, fist, 𝐿 ← 𝐿𝑜𝑠𝑠 (𝐼, 𝐼 ˆ ), next, 𝑀, 𝑆, 𝐶, 𝐴 ← Adam(∇𝐿), then, SplitGaussian or CloneGaussian.
but the code, fist 𝐿 ← 𝐿𝑜𝑠𝑠 (𝐼, 𝐼 ˆ ), next, SplitGaussian or CloneGaussian, the 𝑀, 𝑆, 𝐶, 𝐴 ← Adam(∇𝐿).

I think the paper is right, the Loss is computed on the current 3D-gaussians(before split or clone), and the  Parameters  should be optimized by these observations(before split or clone).

![alg1](https://github.com/graphdeco-inria/gaussian-splatting/assets/13517019/fb05ff26-bf88-476f-a9e9-fbd7cfdc0e9f)


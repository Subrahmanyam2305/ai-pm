---
title: Error - Depth Map Causes More Floaters
type: issue
slug: issue-941
createdAt: '2024-08-22T14:54:44Z'
number: 941
state: closed
labels: []
author: JohannesKrueger
assignees: []
comments: 4
created_at: '2024-08-22T14:54:44Z'
closed_at: '2024-12-22T21:41:31Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/941'
---
# Error - Depth Map Causes More Floaters

**State**: closed | **Labels**: none
**Author**: JohannesKrueger | **Comments**: 4

Hello, thank you very much for the great work. I have already tested the new depth map feature on several datasets based on the depth maps from depth anything v2. However, significantly more floaters appear in all trained models than in the previous version of 3D Gaussian Splatting.
Although the new version delivers a higher PSNR, the many floaters and the minimal training time have become significantly negative. Are there other tests for the new version or have I perhaps made mistakes during training?

The results mentioned come from "smaller - to medium sized models" initialized with 15 - 100k splats and trained with 7k, 30k, 100k steps to approx. 300k - 3 million splats.

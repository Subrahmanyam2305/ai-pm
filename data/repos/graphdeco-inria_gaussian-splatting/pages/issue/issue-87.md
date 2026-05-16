---
title: Why the output point cloud not align with the input sparse point cloud?
type: issue
slug: issue-87
createdAt: '2023-08-13T04:49:47Z'
number: 87
state: closed
labels: []
author: sumai-1998
assignees: []
comments: 11
created_at: '2023-08-13T04:49:47Z'
closed_at: '2023-08-14T12:37:30Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/87'
---
# Why the output point cloud not align with the input sparse point cloud?

**State**: closed | **Labels**: none
**Author**: sumai-1998 | **Comments**: 11

The two point clouds are at ./output-train/input.ply(green) and  ./output-train/point_cloud/iteration_30000/point_cloud.ply(red), I use the 'train' data, and the 'train' in these two point clouds not align as show in the figure below
![input_and_30000iter](https://github.com/graphdeco-inria/gaussian-splatting/assets/53565345/c17c71c4-6ba5-4faa-bedf-26cf7c19bb80)
both point clouds are down sampled to 20,000 vertices for better visualization. 
input sparse point cloud from colmap
![input-point-cloud](https://github.com/graphdeco-inria/gaussian-splatting/assets/53565345/a073bc2b-a342-4332-869d-af6f050a8074)

generated point cloud at 30000 iterations
![30000iter-point-cloud](https://github.com/graphdeco-inria/gaussian-splatting/assets/53565345/6f21f13f-ffd6-46cb-b706-87fb5b136458)



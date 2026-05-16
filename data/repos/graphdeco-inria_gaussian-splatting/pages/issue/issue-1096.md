---
title: Bug in the gradient computation in the backward.cu file!
type: issue
slug: issue-1096
createdAt: '2024-12-05T13:06:14Z'
number: 1096
state: closed
labels: []
author: Developer-KS
assignees: []
comments: 5
created_at: '2024-12-05T13:06:14Z'
closed_at: '2024-12-05T14:16:04Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1096'
---
# Bug in the gradient computation in the backward.cu file!

**State**: closed | **Labels**: none
**Author**: Developer-KS | **Comments**: 5

It seems there is a bug in the code of computing gradient wrt. conic2D:

`atomicAdd(&dL_dconic2D[global_id].x, -0.5f * gdx * d.x * dL_dG);`
`atomicAdd(&dL_dconic2D[global_id].y, -0.5f * gdx * d.y * dL_dG);`
`atomicAdd(&dL_dconic2D[global_id].w, -0.5f * gdy * d.y * dL_dG);`

the `0.5f` should be removed for the second line, please check!

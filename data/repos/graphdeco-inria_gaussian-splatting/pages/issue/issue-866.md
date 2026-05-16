---
title: cuda backwards is not used?
type: issue
slug: issue-866
createdAt: '2024-06-25T03:49:48Z'
number: 866
state: closed
labels: []
author: Zhaoyibinn
assignees: []
comments: 1
created_at: '2024-06-25T03:49:48Z'
closed_at: '2024-06-25T04:16:05Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/866'
---
# cuda backwards is not used?

**State**: closed | **Labels**: none
**Author**: Zhaoyibinn | **Comments**: 1

This may be a foolish question, does the backwards section of cuda code seem to be unused? I have checked the backpropagation in the Python section and it seems to be using the Adam optimizer in PyTorch directly. 
In addition, even after deleting the backwards related code in rasterizepoints.cu, it still runs normally. 
Is this normal? Where is the entry point in the Python code if the backwards section of CUDA code is used?

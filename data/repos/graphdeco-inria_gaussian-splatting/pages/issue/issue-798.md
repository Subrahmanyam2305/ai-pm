---
title: Training time breakdown
type: issue
slug: issue-798
createdAt: '2024-05-09T13:47:00Z'
number: 798
state: closed
labels: []
author: AmeYatoro
assignees: []
comments: 0
created_at: '2024-05-09T13:47:00Z'
closed_at: '2024-05-09T13:47:24Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/798'
---
# Training time breakdown

**State**: closed | **Labels**: none
**Author**: AmeYatoro | **Comments**: 0

In the paper, the author mentioned that "The majority (∼80%) of our training time is spent in Python code, since...". However, I did a runtime breakdown on traing of 3DGS using torch.cuda.Event(), and it turns out that most of the time is spent on the backward propagation(which is implemented by CUDA), can anyone please explain if there is a misunderstanding?

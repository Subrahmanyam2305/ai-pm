---
title: Training Time Breakdown
type: issue
slug: issue-799
createdAt: '2024-05-09T13:48:00Z'
number: 799
state: open
labels: []
author: AmeYatoro
assignees: []
comments: 0
created_at: '2024-05-09T13:48:00Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/799'
---
# Training Time Breakdown

**State**: open | **Labels**: none
**Author**: AmeYatoro | **Comments**: 0

In the paper, the author mentioned that "The majority (∼80%) of our training time is spent in Python code, since...". However, I did a runtime breakdown on training of 3DGS using torch.cuda.Event(), and it turns out that most of the time is spent on the backward propagation(which is implemented by CUDA), can anyone please explain if there is a misunderstanding?

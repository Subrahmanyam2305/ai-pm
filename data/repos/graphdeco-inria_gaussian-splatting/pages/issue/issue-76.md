---
title: Fail to run the optimizer
type: issue
slug: issue-76
createdAt: '2023-08-07T07:27:27Z'
number: 76
state: closed
labels: []
author: libingzeng
assignees: []
comments: 5
created_at: '2023-08-07T07:27:27Z'
closed_at: '2023-09-12T16:07:48Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/76'
---
# Fail to run the optimizer

**State**: closed | **Labels**: none
**Author**: libingzeng | **Comments**: 5

Hi there,

Thank you so much for your excellent work!

I am trying to run the optimizer like this:
`python train.py -s data/db/playroom -m output/playroom
`

The output log is as follows:
```
Reading camera 225/225 [07/08 02:12:50]
Loading Training Cameras [07/08 02:12:50]
Loading Test Cameras [07/08 02:14:07]
Number of points at initialisation :  37005 [07/08 02:14:11]
Training progress:   0%|                            | 0/30000 [00:00<?, ?it/s]
Connected by ('127.0.0.1', 60074) [07/08 02:14:13]
**Floating point exception (core dumped)**
```
I have been stuck in this situation for quite some time, and I would greatly appreciate any suggestions or advice you may have.


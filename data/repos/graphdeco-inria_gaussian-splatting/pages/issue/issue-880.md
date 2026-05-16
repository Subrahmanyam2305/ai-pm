---
title: No module named simple_knn
type: issue
slug: issue-880
createdAt: '2024-07-09T10:41:06Z'
number: 880
state: open
labels: []
author: seanzhuh
assignees: []
comments: 9
created_at: '2024-07-09T10:41:06Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/880'
---
# No module named simple_knn

**State**: open | **Labels**: none
**Author**: seanzhuh | **Comments**: 9

Hi, I've successfully compiled and installed simple_knn under the directory submodules/simple_knn using `pip install -e .`. 
But when I run python train.py the gaussian_model.py in scene complains that it can not find simple_knn package, however, I `pip show simple_knn`, it does exist. What could be the problem?

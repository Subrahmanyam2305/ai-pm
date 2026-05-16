---
title: Version compatibility issue between colmap and glog
type: issue
slug: issue-1126
createdAt: '2025-01-02T10:07:23Z'
number: 1126
state: open
labels: []
author: entronad
assignees: []
comments: 3
created_at: '2025-01-02T10:07:23Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1126'
---
# Version compatibility issue between colmap and glog

**State**: open | **Labels**: none
**Author**: entronad | **Comments**: 3

Currently, colmap 3.11.1 is only compatible with glog 0.6.0, not the latest version 0.7.1, due to a change in the signature of a send function.
For those looking to compile and install on Linux, a feasible combination of versions is: colmap 3.11.1, glog 0.6.0, and ceres-solver 2.2.0.
I hope this experience can assist those who wish to use colmap with CUDA on Linux.

https://github.com/colmap/colmap/issues/3091

---
title: Version compatibility issue between colmap and glog
type: issue
tags:
  - issue
---
# Version compatibility issue between colmap and glog

**State**: open | **Labels**: none
**Author**: entronad | **Comments**: 3

Currently, colmap 3.11.1 is only compatible with glog 0.6.0, not the latest version 0.7.1, due to a change in the signature of a send function.
For those looking to compile and install on Linux, a feasible combination of versions is: colmap 3.11.1, glog 0.6.0, and ceres-solver 2.2.0.
I hope this experience can assist those who wish to use colmap with CUDA on Linux.

https://github.com/colmap/colmap/issues/3091

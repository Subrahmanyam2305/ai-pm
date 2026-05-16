---
title: fix FileNotFoundError when loading colmap sparse model
type: pr
slug: pr-1
createdAt: '2023-07-10T06:31:11Z'
number: 1
state: closed
merged: true
author: yzslab
reviewers: []
created_at: '2023-07-10T06:31:11Z'
merged_at: '2023-07-10T08:12:21Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/pull/1'
base: main
head: main
---
# PR #1: fix FileNotFoundError when loading colmap sparse model

**State**: closed (merged)
**Author**: yzslab
**Changes**: +undefined/-undefined across undefined files
**Branch**: main → main

Hi, the colmap sparse model uses upper-case `3D` rather than `3d` as filename [(scripts/python/read_write_model.py#L437)](https://github.com/colmap/colmap/blob/2f41a507d7a7df7810ebe56d1e2999d5bd8023fc/scripts/python/read_write_model.py#L437).
All the scenes provided on your project page are using `points3D.bin`:
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/564361/3965af67-9db1-484d-8040-437f18bb9fb1)


This pull request will fix FileNotFoundError when loading colmap sparse model.

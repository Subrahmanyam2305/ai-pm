---
title: Quaternions are not unit when writing out ply's in ASCII
type: issue
slug: issue-716
createdAt: '2024-03-18T19:36:11Z'
number: 716
state: open
labels: []
author: msouiai
assignees: []
comments: 1
created_at: '2024-03-18T19:36:11Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/716'
---
# Quaternions are not unit when writing out ply's in ASCII

**State**: open | **Labels**: none
**Author**: msouiai | **Comments**: 1

Hi,

I am looking into the resulting GS PLY's and noticed that the Quaternions are not of unit length and the opacitiy values are often negative. I am dumping the ASCII plys here:
https://github.com/graphdeco-inria/gaussian-splatting/blob/main/scene/gaussian_model.py#L208
as follows
`PlyData([el], text=True).write(path)`
Am I misunderstanding something? 

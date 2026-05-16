---
title: >-
  Seek advice from experts: How about the difficulty between mesh-gen and
  gs-gen?
type: issue
slug: issue-600
createdAt: '2024-01-06T12:08:21Z'
number: 600
state: closed
labels: []
author: yuedajiong
assignees: []
comments: 0
created_at: '2024-01-06T12:08:21Z'
closed_at: '2024-02-09T23:07:33Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/600'
---
# Seek advice from experts: How about the difficulty between mesh-gen and gs-gen?

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 0

In generative (non-reconstructive) mode, what is the difficulty in generating meshes and gauss-splatting (gs)? 
Is generating meshes really more challenging than gauss-splatting? 

Keywords: 
1. generative mode,  not constructive
2. gs requires surface alignment similar to constraints after SuGaR.


Why do I have such a stupid question?
1) finally, we need most of stereo objects can be interacted, not only for 'see', so surface is necessary.
2) the GS is real-time, but it still 2.5D, no accurace depth and surface;  so far, all surface-constraint algorithms are not real-time, eg SuGaR quality is ok, but not realtime. the depth is very diffcult to fit, I guess that we can not get a real-time surface-aligned algorihthm.
3) and finally, the stereo task is a generative task, but not reconstructive task; so, I need decide the output is mesh or gs-points with suface aligned.





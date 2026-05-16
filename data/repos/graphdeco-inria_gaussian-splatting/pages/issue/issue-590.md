---
title: >-
  What are the differents among different GSs while
  {observation/camera-position, environment-lighting, object-shape} changing,
  ...
type: issue
slug: issue-590
createdAt: '2024-01-03T09:02:24Z'
number: 590
state: closed
labels: []
author: yuedajiong
assignees: []
comments: 0
created_at: '2024-01-03T09:02:24Z'
closed_at: '2024-02-09T23:13:52Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/590'
---
# What are the differents among different GSs while {observation/camera-position, environment-lighting, object-shape} changing, ...

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 0

Assumption: 
1）A real person is dancing in a room with multiple sets of lights, and the camera is capturing the dancer's movements from various angles.
2）Disregarding the simplified-representation of 4D GS.

GS_t+0:   light-left:on, light-right:off;    body-posture: standing；  camera-pose:  clockwise degree 30
GS_t+1:   light-left:off, light-right:on;    body-posture: squatting;    camera-pose:  clockwise degree 45
anyway,  a word:  same object, very different.

potential differents:
1) GS point internal:  position/mean,  covariance(R, S),  opacity(iff not regulized to bin-val then remove by surface optimization),  SH ...
2) number of GS points  (KEY!!!)

iff we need different number of points, that is very complex;  if keep same number, maybe, the representational capability is a problem.





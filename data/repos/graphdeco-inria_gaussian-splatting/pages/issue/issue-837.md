---
title: Which Gaussians are optimized?
type: issue
slug: issue-837
createdAt: '2024-06-03T22:47:30Z'
number: 837
state: open
labels: []
author: robofar
assignees: []
comments: 3
created_at: '2024-06-03T22:47:30Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/837'
---
# Which Gaussians are optimized?

**State**: open | **Labels**: none
**Author**: robofar | **Comments**: 3

Hello. I have one question regarding which Gaussians are optimized. IfI have set of N Gaussians, and I have one posed frame, in whose viewing frustum lies M Gaussians. Are only these M Gaussians that are in viewing frustum can be optimized, or there is some possibility that Gaussians outside viewing frustum (i.e. some of those N-M Gaussians) can be optimized as well? 

So in short, are only Gaussians that are im viewing frustum and that contribute to rendering image are optimized, or not neccessary? 

And how you define viewing frustum in your paper? As only front-cone or front and back cone?

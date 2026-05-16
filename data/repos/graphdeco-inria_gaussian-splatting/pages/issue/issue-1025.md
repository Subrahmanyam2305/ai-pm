---
title: Is it possible to load GS ply file then do training again?
type: issue
slug: issue-1025
createdAt: '2024-10-25T06:14:38Z'
number: 1025
state: closed
labels: []
author: oUp2Uo
assignees: []
comments: 1
created_at: '2024-10-25T06:14:38Z'
closed_at: '2024-10-25T11:00:54Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1025'
---
# Is it possible to load GS ply file then do training again?

**State**: closed | **Labels**: none
**Author**: oUp2Uo | **Comments**: 1

Hi, I wonder if it is possible to load GS ply then do training?
For instance, since background usually is far away, so there wolud be "frog" points in the result GS ply file. We could manually delete these points by editing tool like `supersplat`. But this may make some parts of the remain objects be transparent. If we could re-train using this edited GS ply as starting point, we could only change the alpha of the points without densification. I guess if this method could get a better result for the main objects.
Thank you.

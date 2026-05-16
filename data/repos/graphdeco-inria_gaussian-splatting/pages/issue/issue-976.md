---
title: Can we spefify the initial image pair in colmap.py?
type: issue
slug: issue-976
createdAt: '2024-09-06T15:38:58Z'
number: 976
state: open
labels: []
author: lemonci
assignees: []
comments: 0
created_at: '2024-09-06T15:38:58Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/976'
---
# Can we spefify the initial image pair in colmap.py?

**State**: open | **Labels**: none
**Author**: lemonci | **Comments**: 0

I am trying to compare the quality of multiple GS model after adding more images.

However, as the initial image pair of the colmap cannot be fixed. the camera poses of the input images are not the same every time and makes the comparison difficult.

Any suggestions to change/call convert.py so that the camera pose of the same image can remain the same after colmap conversion each time?

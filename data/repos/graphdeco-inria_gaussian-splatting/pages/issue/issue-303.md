---
title: Q about COLMAP Camera Model?
type: issue
slug: issue-303
createdAt: '2023-10-10T09:29:09Z'
number: 303
state: closed
labels: []
author: TwiceMao
assignees: []
comments: 4
created_at: '2023-10-10T09:29:09Z'
closed_at: '2023-10-11T06:23:57Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/303'
---
# Q about COLMAP Camera Model?

**State**: closed | **Labels**: none
**Author**: TwiceMao | **Comments**: 4

In your dataset_readers.py, the code only handles the camera models SIMPLE_PINHOLE and PINHOLE, but does not handle the SIMPLE_RADIAL type. I would like to ask if there is any rationale for this? The reason I can think of may be that the 3D Gaussian may not perform well after COLMAP processing with the camera model set to SIMPLE_RADIAL. Thank you for your answer~
@Snosixtyboo 
@grgkopanas 

---
title: Question about using COLMAP for dividing train/test.
type: issue
slug: issue-617
createdAt: '2024-01-17T04:37:27Z'
number: 617
state: closed
labels: []
author: YJ-142150
assignees: []
comments: 5
created_at: '2024-01-17T04:37:27Z'
closed_at: '2024-02-09T22:50:53Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/617'
---
# Question about using COLMAP for dividing train/test.

**State**: closed | **Labels**: none
**Author**: YJ-142150 | **Comments**: 5

Firstly, thank you for your great work.
I have a question about utilizing the COLMAP.
We usually extract point clouds and camera poses from the images by COLMAP.
To get camera pose, we usually run COLMAP simultaneously with both train & test dataset.
However, it seems to get point clouds from test dataset.

How did you manage this problem?
Is there a way to get rid of test datasets' point clouds?

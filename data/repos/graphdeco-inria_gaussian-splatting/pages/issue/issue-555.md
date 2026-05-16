---
title: Question about the gaussian's opacity
type: issue
slug: issue-555
createdAt: '2023-12-15T13:14:22Z'
number: 555
state: closed
labels: []
author: leblond14u
assignees: []
comments: 2
created_at: '2023-12-15T13:14:22Z'
closed_at: '2023-12-18T13:28:22Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/555'
---
# Question about the gaussian's opacity

**State**: closed | **Labels**: none
**Author**: leblond14u | **Comments**: 2

Dear authors, 

Thank you for this great work. 
My question is about the gaussians opacity values :
In the code when looking at the opacity of each gaussians (`gaussians._opacity` tensor) during training I observed that the values could be negatives and were not bounded between 0 and 1 as I originally thought looking at your paper. 
Is there something I am missing or misinterpreting ? 

Thank you in advance for your answer,
Best regards


---
title: Questions Regarding Experimental Settings
type: issue
slug: issue-82
createdAt: '2023-08-10T03:34:11Z'
number: 82
state: closed
labels: []
author: xidao4
assignees: []
comments: 3
created_at: '2023-08-10T03:34:11Z'
closed_at: '2023-08-13T05:31:42Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/82'
---
# Questions Regarding Experimental Settings

**State**: closed | **Labels**: none
**Author**: xidao4 | **Comments**: 3

Dear Authors, I'm reaching out to you with some questions about the experimental settings described in your paper, as I've been unable to replicate the accuracy results. I have two specific questions:

In the paper, you mention that "we periodically remove Gaussians that are very large in worldspace and those that have a big footprint in viewspace." In the source code, the threshold for removing large points in viewspace is set to 20. Could you please clarify what threshold value was used in the experiments that achieved the accuracy reported in the paper?

The paper also states that you "clone the Gaussians by simply creating a copy of the same size, and moving it in the direction of the positional gradient." However, the source code doesn't seem to include the movement of the new points. Was this operation performed in the experiments that led to the paper's accuracy?

I would like to express my gratitude for your work and look forward to your response to help us better understand the implementation details. Thank you!

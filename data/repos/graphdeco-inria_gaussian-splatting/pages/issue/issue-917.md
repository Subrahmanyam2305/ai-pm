---
title: Question about frustum culling options
type: issue
slug: issue-917
createdAt: '2024-08-01T06:23:47Z'
number: 917
state: open
labels: []
author: TheKyu27
assignees: []
comments: 1
created_at: '2024-08-01T06:23:47Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/917'
---
# Question about frustum culling options

**State**: open | **Labels**: none
**Author**: TheKyu27 | **Comments**: 1

First and foremost, I would like to thank you for sharing your code and research with the community. It has been incredibly helpful and insightful for my project.

I have a question regarding a specific part of your code in auxiliary.h that I was hoping you could clarify.

in the following line:
`if (p_view.z <= 0.2f)// || ((p_proj.x < -1.3 || p_proj.x > 1.3 || p_proj.y < -1.3 || p_proj.y > 1.3)))
`
I noticed that frustum culling for x and y has been commented out. I am curious to understand the reasoning behind excluding x and y frustum culling via comments.

Using the HyperNeRF dataset for testing, I observed that there is not a significant difference in accuracy when the x and y frustum culling is enabled versus when it is disabled. However, the number of Gaussians differs notably, with many Gaussians being skipped during the frustum culling stage when the x and y checks are enabled.

Could you please provide some insights into why the x and y frustum culling was commented out? 

Thank you once again for your valuable contribution to the field and for your time in addressing my query. Your work has been a significant asset in advancing my research.

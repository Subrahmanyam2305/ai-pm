---
title: >-
  The feature initialization in create_from_pcd in gaussian_model.py seems
  confusing....
type: issue
slug: issue-858
createdAt: '2024-06-20T07:29:17Z'
number: 858
state: open
labels: []
author: shuyueW1991
assignees: []
comments: 0
created_at: '2024-06-20T07:29:17Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/858'
---
# The feature initialization in create_from_pcd in gaussian_model.py seems confusing....

**State**: open | **Labels**: none
**Author**: shuyueW1991 | **Comments**: 0

https://github.com/graphdeco-inria/gaussian-splatting/blob/472689c0dc70417448fb451bf529ae532d32c095/scene/gaussian_model.py#L130

The above is the line of code. IMHO, the features was created with its 2nd dimensions being 3. In this way, there seems impossible to add substantial change by the line `features[:,3:,1:]`. And I think with the `fused_color` injection, the rest stays being zero. In conclusion, I think this line does not affect the code running in effect. 

---
title: max_radii2D does not  seem to be work correctly.
type: issue
slug: issue-1108
createdAt: '2024-12-15T08:51:06Z'
number: 1108
state: open
labels: []
author: archershot
assignees: []
comments: 0
created_at: '2024-12-15T08:51:06Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1108'
---
# max_radii2D does not  seem to be work correctly.

**State**: open | **Labels**: none
**Author**: archershot | **Comments**: 0

https://github.com/graphdeco-inria/gaussian-splatting/blob/54c035f7834b564019656c3e3fcc3646292f727d/scene/gaussian_model.py#L452-L469

https://github.com/graphdeco-inria/gaussian-splatting/blob/54c035f7834b564019656c3e3fcc3646292f727d/scene/gaussian_model.py#L388-L407

max_radii2D was used for gaussian prune. While it would be always set to zero before by densification_postfix of densify_and_clone/densify_and_split.



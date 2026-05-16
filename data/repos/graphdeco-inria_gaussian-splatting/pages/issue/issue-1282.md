---
title: Training fails without alpha_mask
type: issue
slug: issue-1282
createdAt: '2025-10-25T13:33:05Z'
number: 1282
state: open
labels: []
author: hahahataeyun
assignees: []
comments: 0
created_at: '2025-10-25T13:33:05Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1282'
---
# Training fails without alpha_mask

**State**: open | **Labels**: none
**Author**: hahahataeyun | **Comments**: 0

Hello, 
I encountered the same problem discussed in #1038 , and I tried training after removing the alpha_mask block in train.py as mentioned in the previous issue.
However, the estimated training time is now 5 hours, which I do not find reasonable (it used to take less than 10 minutes with the same nerf synthetic dataset). 

Has anyone faced the same problem? 

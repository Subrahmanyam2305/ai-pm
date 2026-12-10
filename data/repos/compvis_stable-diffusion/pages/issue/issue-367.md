---
title: Question about additional steps
type: issue
slug: issue-367
createdAt: '2022-10-08T17:57:51Z'
number: 367
state: open
labels: []
author: k128
assignees: []
comments: 0
created_at: '2022-10-08T17:57:51Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/367'
---
# Question about additional steps

**State**: open | **Labels**: none
**Author**: k128 | **Comments**: 0

I've noticed that adding additional steps often changes the model output completely.  If I run the same seed/settings through with 10, 20, 30, 40, 50 steps I get different non-noisy results instead of progressively less noisy versions of the same result.  What's going on under the hood here and is there a way to directly manipulate it?  For example, could I have it do 50 steps with the 30-step process to get a super-denoised version of the 30-step result instead of a completely separate result?

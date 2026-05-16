---
title: >-
  Question about backward: Is there any error in the calculation of
  dL_dconic2D.z?
type: issue
slug: issue-567
createdAt: '2023-12-22T09:07:10Z'
number: 567
state: closed
labels: []
author: will-zzy
assignees: []
comments: 6
created_at: '2023-12-22T09:07:10Z'
closed_at: '2023-12-22T14:23:32Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/567'
---
# Question about backward: Is there any error in the calculation of dL_dconic2D.z?

**State**: closed | **Labels**: none
**Author**: will-zzy | **Comments**: 6

Thanks for your excellent jobs!
I have a question about your backward process. In `backward.cu` line 551, why `dL_dconic2D.w` is updated? Should it be `dL_dconic2D.z`? And should dL_dconic2D.y be `-1.0f * gdx * d.y * dL_dG` Here is my calculation:
![question_github_3dgs](https://github.com/graphdeco-inria/gaussian-splatting/assets/54033655/59e0e3ba-0fbb-42fe-a401-d45151b865ad)

If I make any mistakes, please point them out. Thanks for a lot !

---
title: PLY flag for AA proposal
type: issue
slug: issue-1209
createdAt: '2025-04-16T10:38:11Z'
number: 1209
state: open
labels: []
author: slimbuck
assignees: []
comments: 0
created_at: '2025-04-16T10:38:11Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1209'
---
# PLY flag for AA proposal

**State**: open | **Labels**: none
**Author**: slimbuck | **Comments**: 0

Hello,

It would useful for downstream tools and viewers to know whether a scene was generated with antialiasing or not.

I would like to propose we add a standard comment line to the output PLY header which would indicate when the scene was trained with antialiasing.

The entry could be made general, so that similar future flags could be added if ever they were needed, something like:

`comment train_flags antialiasing`

Thanks!

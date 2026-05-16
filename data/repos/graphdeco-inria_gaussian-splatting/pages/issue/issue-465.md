---
title: background removal
type: issue
slug: issue-465
createdAt: '2023-11-12T17:59:48Z'
number: 465
state: open
labels: []
author: mikebilly
assignees: []
comments: 13
created_at: '2023-11-12T17:59:48Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/465'
---
# background removal

**State**: open | **Labels**: none
**Author**: mikebilly | **Comments**: 13

I'm trying to separate the background from the foreground by making the background transparent. I tried making the background transparent on the input images before giving to gaussian-splatting but it doesn't work. If I give it RGBA images where the background's alpha is 0, gaussian-splatting just ignores it and still gives out model with visible background. Can anyone help me?

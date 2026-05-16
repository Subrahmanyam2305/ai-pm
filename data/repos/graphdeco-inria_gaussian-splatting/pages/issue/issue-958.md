---
title: The effect of high-resolution images on results
type: issue
slug: issue-958
createdAt: '2024-08-30T06:49:10Z'
number: 958
state: open
labels: []
author: fy99925
assignees: []
comments: 10
created_at: '2024-08-30T06:49:10Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/958'
---
# The effect of high-resolution images on results

**State**: open | **Labels**: none
**Author**: fy99925 | **Comments**: 10

I used A100 on the server to train the original resolution image (almost 5600*3600), with all parameters unchanged and 30,000 iterations. The result is blurrier than the image training that is automatically cropped to 1.6k. It is strange. I think higher resolution images may lead to better results.

I wonder about this, what is the effect of high resolution images on guassian splatting? How can I use high resolution images better in gs?

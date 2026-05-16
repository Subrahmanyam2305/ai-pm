---
title: Changes in image size after processing my own data with "convert.py"
type: issue
slug: issue-1024
createdAt: '2024-10-25T03:44:53Z'
number: 1024
state: closed
labels: []
author: MnKnight1
assignees: []
comments: 5
created_at: '2024-10-25T03:44:53Z'
closed_at: '2024-10-28T09:35:15Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1024'
---
# Changes in image size after processing my own data with "convert.py"

**State**: closed | **Labels**: none
**Author**: MnKnight1 | **Comments**: 5

I put my own data in the directory `<location>/input`,the size of images is` [4032x2268]`.
After running the comannd` python convert.py -s <location>`, new folder `<location>/images` was created，but the size of new images is `[3919x2207]`,which is smaller than original size` [4032x2268]`.
I want the image to remain the original size. What should I do?

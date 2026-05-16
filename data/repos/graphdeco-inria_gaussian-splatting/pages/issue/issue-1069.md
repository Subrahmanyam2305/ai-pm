---
title: Compatibility issues with splats trained prior to Anti-Aliasing Feature?
type: issue
slug: issue-1069
createdAt: '2024-11-15T16:33:11Z'
number: 1069
state: open
labels: []
author: MACILLAS
assignees: []
comments: 0
created_at: '2024-11-15T16:33:11Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1069'
---
# Compatibility issues with splats trained prior to Anti-Aliasing Feature?

**State**: open | **Labels**: none
**Author**: MACILLAS | **Comments**: 0

Thank you authors for the fantastic work on updating the repo with the new features!

I previously trained a splat before the depth-regularization and anti-aliasing. I had no issue using the depth PR in Aug however when using the anti-aliasing PR in Oct my rendered image is just background color with a few floating points (see below).
 
This should be a picture of a tower... They look like the Gaussian centers but I'm not sure.  

![rgb_7 0](https://github.com/user-attachments/assets/610abd52-0cde-42ee-9310-cabbbabc8c98)

I'm using the latest diff-rasterizer per previous issues. And I've looked through the changelogs but I'm not sure what I'm missing... Is there something changed about the format of the .ply? 

Any advice would be very welcome! :) 

---
title: Issues with the output point cloud files
type: issue
slug: issue-855
createdAt: '2024-06-18T18:09:27Z'
number: 855
state: open
labels: []
author: JyothiPudota
assignees: []
comments: 3
created_at: '2024-06-18T18:09:27Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/855'
---
# Issues with the output point cloud files

**State**: open | **Labels**: none
**Author**: JyothiPudota | **Comments**: 3

I downloaded the set of 2d images for example playroom images and then used python convert.py -s data/playroom after converting it into the proper format trained using python train.py -s data/playroom. The output folder for iterations 7000 and 30000 point cloud files was small compared with the pertained models. 
After viewing the outputs using SIBR_Gaussian viewer it shows something like below for splats and Ellipsodis render mode.

![github](https://github.com/graphdeco-inria/gaussian-splatting/assets/95625427/0611f384-c86c-40be-b48f-c7d5f8722fdc)
But for Initial points render mode it is showing as expected.
![github2](https://github.com/graphdeco-inria/gaussian-splatting/assets/95625427/f6fb6dde-5243-4ef5-9f5c-01da33fc58cb)
Can anyone please let me know what is the problem here?

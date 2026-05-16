---
title: The number of points  is decreasing when training large-scale scenes.
type: issue
slug: issue-161
createdAt: '2023-09-04T08:09:04Z'
number: 161
state: closed
labels: []
author: xiemeilong
assignees: []
comments: 6
created_at: '2023-09-04T08:09:04Z'
closed_at: '2023-09-14T07:38:12Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/161'
---
# The number of points  is decreasing when training large-scale scenes.

**State**: closed | **Labels**: none
**Author**: xiemeilong | **Comments**: 6

I am training a large-scale scene, close to eight thousand images. However, the training results are not ideal. I looked at the size of the point_cloud.ply files in the checkpoints, which was over 500 MB after 3000 iterations but only around 90 MB after 9000 iterations. It kept getting smaller after that, ending up at just over 8 MB. 

```
python train.py -s ../data/gs/xingyuanbian2 -i images_4 --data_device cpu \
--position_lr_init 0.0000016 --position_lr_final 0.000000016 --scaling_lr 0.00005 --save_iterations 3000 9000  15000
```

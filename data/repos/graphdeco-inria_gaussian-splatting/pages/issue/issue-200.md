---
title: Large scenes are unable to achieve the same effects as small scenes.
type: issue
slug: issue-200
createdAt: '2023-09-14T07:49:47Z'
number: 200
state: closed
labels: []
author: xiemeilong
assignees: []
comments: 3
created_at: '2023-09-14T07:49:47Z'
closed_at: '2023-09-22T13:12:30Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/200'
---
# Large scenes are unable to achieve the same effects as small scenes.

**State**: closed | **Labels**: none
**Author**: xiemeilong | **Comments**: 3

I tried a scene with around 8000 images, and used a subset of the images to test a small scene. The small scene used default parameters and achieved good results. However, the large scene still had worse results than the small scene after multiple tests. I noticed that during training of the large scene, the points tended to grow larger instead of splitting. I reduced these two parameters （ `--densify_grad_threshold 0.00008  --percent_dense 0.002 `）to get slightly better results.  While also increasing the number of iterations



```
python train.py -s ../data/gs/xingyuanbian --data_device cpu --position_lr_init 0.000024 --position_lr_final 0.0000008  \
 --scaling_lr 0.005     --densify_until_iter 35000 --iterations 50000 --opacity_reset_interval 4000    --densify_grad_threshold 0.00008 \
 --percent_dense 0.002  --position_lr_max_steps 50000 -w  --test_iterations 2500 5500 8500  11000  15000  20000 25000 30000 35000 40000  45000 50000

```
large scene result:
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/2681638/373ec7db-9e7d-4e6f-b0a7-4e99c8f8fdf2)
small scene result:
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/2681638/b724789b-2531-43bd-b49c-c3a990854cab)

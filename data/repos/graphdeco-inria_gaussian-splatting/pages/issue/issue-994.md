---
title: >-
  branch dev: TypeError: __new__() got an unexpected keyword argument
  'antialiasing'
type: issue
slug: issue-994
createdAt: '2024-09-24T13:14:48Z'
number: 994
state: closed
labels: []
author: zhangwenniu
assignees: []
comments: 11
created_at: '2024-09-24T13:14:48Z'
closed_at: '2024-09-25T11:19:06Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/994'
---
# branch dev: TypeError: __new__() got an unexpected keyword argument 'antialiasing'

**State**: closed | **Labels**: none
**Author**: zhangwenniu | **Comments**: 11

Hi, when I try to run the dev branch, i got the error: 
```TypeError: __new__() got an unexpected keyword argument 'antialiasing'```
This error occurs in recent days, full error logging are list below: 
```
Optimizing data/output/test9
Output folder: data/output/test9 [24/09 13:06:32]
Tensorboard not available: not logging progress [24/09 13:06:32]
Reading camera 100/100 [24/09 13:06:32]
Loading Training Cameras [24/09 13:06:32]
Loading Test Cameras [24/09 13:06:35]
Number of points at initialisation :  30840 [24/09 13:06:35]
Training progress:   0%|                                                                                                                                          | 0/30000 [00:00<?, ?it/s]Traceback (most recent call last):
  File "train.py", line 252, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 94, in training
    render_pkg = render(viewpoint_cam, gaussians, pipe, bg, use_trained_exp=dataset.train_test_exp)
  File "/home/zhangwenniu/github/gaussian-splatting-docker/gaussian_renderer/__init__.py", line 49, in render
    antialiasing=pipe.antialiasing
TypeError: __new__() got an unexpected keyword argument 'antialiasing'
Training progress:   0%|            
```

I think this problem maybe relate to one recent commit of antialising code updates. 
[commit b4332aa](https://github.com/graphdeco-inria/gaussian-splatting/commit/b4332aae6a77ce57f8834489b1f625a8f5f05c7b#diff-8c727bf8c5ac33322e087f17ee568f526e50d21635cb0f22c314e0755cc7e609R50)

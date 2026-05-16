---
title: 'Runtime Error: CUDA out of memory'
type: issue
slug: issue-676
createdAt: '2024-02-26T13:30:18Z'
number: 676
state: open
labels: []
author: KansaiUser
assignees: []
comments: 5
created_at: '2024-02-26T13:30:18Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/676'
---
# Runtime Error: CUDA out of memory

**State**: open | **Labels**: none
**Author**: KansaiUser | **Comments**: 5

I am trying to run train.py on my dataset of 1362 pictures of 1600x1300 pixels. 
When I do I get

```
 python /root/gaussian-splatting/train.py  -s /Work  --iterations 90000
Optimizing
Output folder: ./output/bb11fedf-2 [26/02 11:48:25]
Tensorboard not available: not logging progress [26/02 11:48:25]
Reading camera 1362/1362 [26/02 11:48:26]
Loading Training Cameras [26/02 11:48:26]
Traceback (most recent call last):
  File "/root/gaussian-splatting/train.py", line 219, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "/root/gaussian-splatting/train.py", line 35, in training
    scene = Scene(dataset, gaussians)
  File "/root/gaussian-splatting/scene/__init__.py", line 73, in __init__
    self.train_cameras[resolution_scale] = cameraList_from_camInfos(scene_info.train_cameras, resolution_scale, args)
  File "/root/gaussian-splatting/utils/camera_utils.py", line 58, in cameraList_from_camInfos
    camera_list.append(loadCam(args, id, c, resolution_scale))
  File "/root/gaussian-splatting/utils/camera_utils.py", line 52, in loadCam
    image_name=cam_info.image_name, uid=id, data_device=args.data_device)
  File "/root/gaussian-splatting/scene/cameras.py", line 46, in __init__
    self.original_image *= torch.ones((1, self.image_height, self.image_width), device=self.data_device)
RuntimeError: CUDA out of memory. Tried to allocate 20.00 MiB (GPU 0; 23.68 GiB total capacity; 21.61 GiB already allocated; 7.56 MiB free; 22.57 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF

```

So apparently the problem is in the line 

```
 self.original_image *= torch.ones((1, self.image_height, self.image_width), device=self.data_device)
```
in line 46  of cameras.py

What could be a solution to this problem?
I am not entirely sure if the number of images (1362) or the size of the images (1600x1300) could be causing the problem. 


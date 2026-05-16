---
title: cuda out of memory
type: issue
slug: issue-1009
createdAt: '2024-10-12T08:53:35Z'
number: 1009
state: open
labels: []
author: datouzhan
assignees: []
comments: 5
created_at: '2024-10-12T08:53:35Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1009'
---
# cuda out of memory

**State**: open | **Labels**: none
**Author**: datouzhan | **Comments**: 5

(gaussian_splatting) root@autodl-container-32ed4aa578-4afa071a:~/gaussian-splatting# python train.py -s /root/autodl-tmp/pazhouta11 -r 1600
Optimizing 
Output folder: ./output/9d30c127-6 [12/10 16:26:13]
Tensorboard not available: not logging progress [12/10 16:26:13]
Reading camera 2927/2927 [12/10 16:26:29]
Loading Training Cameras [12/10 16:26:30]
Traceback (most recent call last):
  File "train.py", line 219, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 35, in training
    scene = Scene(dataset, gaussians)
  File "/root/gaussian-splatting/scene/__init__.py", line 73, in __init__
    self.train_cameras[resolution_scale] = cameraList_from_camInfos(scene_info.train_cameras, resolution_scale, args)
  File "/root/gaussian-splatting/utils/camera_utils.py", line 58, in cameraList_from_camInfos
    camera_list.append(loadCam(args, id, c, resolution_scale))
  File "/root/gaussian-splatting/utils/camera_utils.py", line 52, in loadCam
    image_name=cam_info.image_name, uid=id, data_device=args.data_device)
  File "/root/gaussian-splatting/scene/cameras.py", line 46, in __init__
    self.original_image *= torch.ones((1, self.image_height, self.image_width), device=self.data_device)
RuntimeError: CUDA out of memory. Tried to allocate 20.00 MiB (GPU 0; 47.50 GiB total capacity; 43.46 GiB already allocated; 18.56 MiB free; 46.35 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF
![企业微信截图_17287227908894](https://github.com/user-attachments/assets/2d7bf3b7-4966-4a30-97da-ab4a8b0a99db)
But when I look at the graphics card usage information, there is no process occupying it.I have set export PYTORCH_CUDA_ALLOC_CONF=max_split_size_mb:128.Is there any solution?
Attached is my training configuration 
![企业微信截图_1728723045131](https://github.com/user-attachments/assets/ea601f21-a3a1-4127-a200-a7d021913e95)
![企业微信截图_1728723139733](https://github.com/user-attachments/assets/64eb5f6d-2116-4893-b916-5b116bc39a4a)


---
title: MemoryError
type: issue
slug: issue-381
createdAt: '2023-10-24T07:59:15Z'
number: 381
state: open
labels: []
author: ideszscu
assignees: []
comments: 5
created_at: '2023-10-24T07:59:15Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/381'
---
# MemoryError

**State**: open | **Labels**: none
**Author**: ideszscu | **Comments**: 5

This is what I get when I try to optimize 308 pictures. I don´t know if they are to much, or should I scale it before or I don't have enough space disk... any idea? Thanks

```
Optimizing
Output folder: ./output/cec3bb9c-6 [24/10 09:40:09]
Tensorboard not available: not logging progress [24/10 09:40:09]
Reading camera 308/308 [24/10 09:40:11]
Loading Training Cameras [24/10 09:40:11]
[ INFO ] Encountered quite large input images (>1.6K pixels width), rescaling to 1.6K.
 If this is not desired, please explicitly specify '--resolution/-r' as 1 [24/10 09:40:11]
Traceback (most recent call last):
  File "train.py", line 216, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 35, in training
    scene = Scene(dataset, gaussians)
  File "C:\Users\Usuario\pinokio\api\gaussian-splatting-Windows.git\scene\__init__.py", line 73, in __init__
    self.train_cameras[resolution_scale] = cameraList_from_camInfos(scene_info.train_cameras, resolution_scale, args)
  File "C:\Users\Usuario\pinokio\api\gaussian-splatting-Windows.git\utils\camera_utils.py", line 58, in cameraList_from_camInfos
    camera_list.append(loadCam(args, id, c, resolution_scale))
  File "C:\Users\Usuario\pinokio\api\gaussian-splatting-Windows.git\utils\camera_utils.py", line 41, in loadCam
    resized_image_rgb = PILtoTorch(cam_info.image, resolution)
  File "C:\Users\Usuario\pinokio\api\gaussian-splatting-Windows.git\utils\general_utils.py", line 22, in PILtoTorch
    resized_image_PIL = pil_image.resize(resolution)
  File "C:\Users\Usuario\pinokio\bin\miniconda\envs\gaussian-splatting\lib\site-packages\PIL\Image.py", line 1943, in resize
    return self._new(self.im.resize(size, resample, box))
MemoryError
```

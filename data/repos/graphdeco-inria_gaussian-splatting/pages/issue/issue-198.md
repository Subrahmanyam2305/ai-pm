---
title: '`args.data_device` missing in the pre-trained models'
type: issue
slug: issue-198
createdAt: '2023-09-13T16:07:16Z'
number: 198
state: open
labels: []
author: MCYang273730
assignees: []
comments: 11
created_at: '2023-09-13T16:07:16Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/198'
---
# `args.data_device` missing in the pre-trained models

**State**: open | **Labels**: none
**Author**: MCYang273730 | **Comments**: 11

When I was rendering the official pre-trained models following the instructions in `README.md`, this error occurred:
```
# In README.md:
# python render.py -m <path to pre-trained model> -s <path to COLMAP dataset>
$ python render.py -m truck -s tandt/truck
Looking for config file in truck/cfg_args
Config file found: truck/cfg_args
Rendering truck
Loading trained model at iteration 30000 [12/09 15:58:28]
Reading camera 251/251 [12/09 15:58:30]
Converting point3d.bin to .ply, will happen only the first time you open the scene. [12/09 15:58:30]
Loading Training Cameras [12/09 15:58:31]
Traceback (most recent call last):
  File "/content/gaussian-splatting/render.py", line 66, in <module>
    render_sets(model.extract(args), args.iteration, pipeline.extract(args), args.skip_train, args.skip_test)
  File "/content/gaussian-splatting/render.py", line 40, in render_sets
    scene = Scene(dataset, gaussians, load_iteration=iteration, shuffle=False)
  File "/content/gaussian-splatting/scene/__init__.py", line 73, in __init__
    self.train_cameras[resolution_scale] = cameraList_from_camInfos(scene_info.train_cameras, resolution_scale, args)
  File "/content/gaussian-splatting/utils/camera_utils.py", line 58, in cameraList_from_camInfos
    camera_list.append(loadCam(args, id, c, resolution_scale))
  File "/content/gaussian-splatting/utils/camera_utils.py", line 52, in loadCam
    image_name=cam_info.image_name, uid=id, data_device=args.data_device)
AttributeError: 'GroupParams' object has no attribute 'data_device'
```
It appears that `--data_device` is a required argument to `render.py`?

After browsing the commit history I found that `--data_device` was added one week after the release of the pre-trained models.  As a consequence, `args.data_device` is not found in `truck/cfg_args`.

And yeah, simply adding this option like the following does the job.
```
$ python render.py -m truck -s tandt/truck --data_device cuda
```

Now what should we do?  Add this option manually to the cfg_args of the pre-trained models?  Add `--data_device` to the instructions for evaluating the pre-trained models?  Or modify some of the code?

~I only tested `render.py`, so I am not sure if the same issue arises in the other evaluation scripts.~

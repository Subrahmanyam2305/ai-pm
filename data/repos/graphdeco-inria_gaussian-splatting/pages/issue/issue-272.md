---
title: 'Camera model error: Colmap data'
type: issue
slug: issue-272
createdAt: '2023-10-03T04:28:56Z'
number: 272
state: open
labels: []
author: victorhuzhening
assignees: []
comments: 23
created_at: '2023-10-03T04:28:56Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/272'
---
# Camera model error: Colmap data

**State**: open | **Labels**: none
**Author**: victorhuzhening | **Comments**: 23

I have a question about the camera model of the data: is cameras.bin where the gaussian_splatting model reads the model from? I have a cameras.bin file that I believe specifies PINHOLE model, but I keep getting this error:

Optimizing 
Output folder: ./output/752b4cb7-a [03/10 04:25:09]
Reading camera 1/315Traceback (most recent call last):
  File "/content/gaussian-splatting/train.py", line 216, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "/content/gaussian-splatting/train.py", line 35, in training
    scene = Scene(dataset, gaussians)
  File "/content/gaussian-splatting/scene/__init__.py", line 44, in __init__
    scene_info = sceneLoadTypeCallbacks["Colmap"](args.source_path, args.images, args.eval)
  File "/content/gaussian-splatting/scene/dataset_readers.py", line 145, in readColmapSceneInfo
    cam_infos_unsorted = readColmapCameras(cam_extrinsics=cam_extrinsics, cam_intrinsics=cam_intrinsics, images_folder=os.path.join(path, reading_dir))
  File "/content/gaussian-splatting/scene/dataset_readers.py", line 95, in readColmapCameras
    assert False, "Colmap camera model not handled: only undistorted datasets (PINHOLE or SIMPLE_PINHOLE cameras) supported!"
AssertionError: Colmap camera model not handled: only undistorted datasets (PINHOLE or SIMPLE_PINHOLE cameras) supported!

I also have the files organized as shown in the README. Any clues/tips on what might be causing the problem? Should I maybe specify camera model when I generate the files from Colmap?

Appreciate the help.

---
title: 'ValueError: need at least one array to concatenate'
type: issue
slug: issue-637
createdAt: '2024-01-28T02:34:22Z'
number: 637
state: open
labels: []
author: Gurutva
assignees: []
comments: 1
created_at: '2024-01-28T02:34:22Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/637'
---
# ValueError: need at least one array to concatenate

**State**: open | **Labels**: none
**Author**: Gurutva | **Comments**: 1

i'm using nerf synthetic data. Getting the following error when trying for less number of input images during training like 3 or 4 images , and transforms.json  being generated from dense colmap output. I could successsfully run the code for other scenes, it's just blundering with the "leaves" scene. May be bcoz of number of images and images being picked randomly.

> Optimizing output/nerf_llff_SPARSE_input_DENSE_colmap_KEEP_SAFE\set04\leaves
Output folder: output/nerf_llff_SPARSE_input_DENSE_colmap_KEEP_SAFE\set04\leaves [26/01 05:14:09]
Tensorboard not available: not logging progress [26/01 05:14:09]
Found transforms_train.json file, assuming Blender data set! [26/01 05:14:09]
Reading Training Transforms [26/01 05:14:09]
Reading Test Transforms [26/01 05:14:09]
Traceback (most recent call last):
  File "train.py", line 219, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 35, in training
    scene = Scene(dataset, gaussians)
  File "C:\Gurutva\Nerf_exp\gaussian_splat\gaussian-splatting\scene\__init__.py", line 47, in __init__
    scene_info = sceneLoadTypeCallbacks["Blender"](args.source_path, args.white_background, args.eval)
  File "C:\Gurutva\Nerf_exp\gaussian_splat\gaussian-splatting\scene\dataset_readers.py", line 231, in readNerfSyntheticInfo
    nerf_normalization = getNerfppNorm(train_cam_infos)
  File "C:\Gurutva\Nerf_exp\gaussian_splat\gaussian-splatting\scene\dataset_readers.py", line 61, in getNerfppNorm
    center, diagonal = get_center_and_diag(cam_centers)
  File "C:\Gurutva\Nerf_exp\gaussian_splat\gaussian-splatting\scene\dataset_readers.py", line 47, in get_center_and_diag
    cam_centers = np.hstack(cam_centers)
  File "<__array_function__ internals>", line 6, in hstack
  File "C:\Users\USER\anaconda3\envs\gaussian_splatting\lib\site-packages\numpy\core\shape_base.py", line 345, in hstack
    return _nx.concatenate(arrs, 1)
  File "<__array_function__ internals>", line 6, in concatenate
ValueError: need at least one array to concatenate

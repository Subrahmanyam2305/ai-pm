---
title: >-
  train.py trying to access images under wrong name. "No such file or directory:
  'contax/images/0001-checkpoint.jpg'"
type: issue
slug: issue-445
createdAt: '2023-11-08T13:19:28Z'
number: 445
state: closed
labels: []
author: AntonSoeffing
assignees: []
comments: 3
created_at: '2023-11-08T13:19:28Z'
closed_at: '2023-11-08T14:07:28Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/445'
---
# train.py trying to access images under wrong name. "No such file or directory: 'contax/images/0001-checkpoint.jpg'"

**State**: closed | **Labels**: none
**Author**: AntonSoeffing | **Comments**: 3

I ran the convert.py which seemed to work fine, but when I try to run the train.py I get the following error when it tries to read the camera data:

(.conda_envs/gaussian_splatting) jgaussian-splatting$ python train.py -s contax/
Optimizing 
Output folder: ./output/468bca66-b [08/11 13:12:35]
Tensorboard not available: not logging progress [08/11 13:12:35]
Reading camera 77/119Traceback (most recent call last):
  File "train.py", line 216, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 35, in training
    scene = Scene(dataset, gaussians)
  File "/home/_/gsplat/gaussian-splatting/scene/__init__.py", line 44, in __init__
    scene_info = sceneLoadTypeCallbacks["Colmap"](args.source_path, args.images, args.eval)
  File "/home/_/gsplat/gaussian-splatting/scene/dataset_readers.py", line 145, in readColmapSceneInfo
    cam_infos_unsorted = readColmapCameras(cam_extrinsics=cam_extrinsics, cam_intrinsics=cam_intrinsics, images_folder=os.path.join(path, reading_dir))
  File "/home/_/gsplat/gaussian-splatting/scene/dataset_readers.py", line 99, in readColmapCameras
    image = Image.open(image_path)
  File "/home/_/.conda_envs/gaussian_splatting/lib/python3.7/site-packages/PIL/Image.py", line 3092, in open
    fp = builtins.open(filename, "rb")
FileNotFoundError: [Errno 2] No such file or directory: '/home/_/gsplat/gaussian-splatting/contax/images/0001-checkpoint.jpg'


So its trying to acces thse ****-checkpoint.jpg in the images folder... Yet my images folder only has these:

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/26146401/93783c37-dea7-4455-9c3f-dff2065a5911)

What are the -checkpoint.jpg for? Or is that just a renaming issue that I could fix by adding -checkpoint.jpg behind all the image names?

Thanks!

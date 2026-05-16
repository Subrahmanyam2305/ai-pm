---
title: I got some problems while training... help!
type: issue
slug: issue-407
createdAt: '2023-10-30T03:50:04Z'
number: 407
state: open
labels: []
author: jwc-portkeyspac
assignees: []
comments: 4
created_at: '2023-10-30T03:50:04Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/407'
---
# I got some problems while training... help!

**State**: open | **Labels**: none
**Author**: jwc-portkeyspac | **Comments**: 4

```
(gaussian_splatting) C:\Users\jtoil\gaussian-splatting>python train.py -s data/standard
Optimizing
Output folder: ./output/f63cd780-9 [29/10 22:44:13]
Tensorboard not available: not logging progress [29/10 22:44:13]
Traceback (most recent call last):
  File "C:\Users\jtoil\gaussian-splatting\scene\dataset_readers.py", line 136, in readColmapSceneInfo
    cam_extrinsics = read_extrinsics_binary(cameras_extrinsic_file)
  File "C:\Users\jtoil\gaussian-splatting\scene\colmap_loader.py", line 199, in read_extrinsics_binary
    image_name += current_char.decode("utf-8")
UnicodeDecodeError: 'utf-8' codec can't decode byte 0xc7 in position 0: unexpected end of data

During handling of the above exception, another exception occurred:

Traceback (most recent call last):
  File "train.py", line 219, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 35, in training
    scene = Scene(dataset, gaussians)
  File "C:\Users\jtoil\gaussian-splatting\scene\__init__.py", line 44, in __init__
    scene_info = sceneLoadTypeCallbacks["Colmap"](args.source_path, args.images, args.eval)
  File "C:\Users\jtoil\gaussian-splatting\scene\dataset_readers.py", line 141, in readColmapSceneInfo
    cam_extrinsics = read_extrinsics_text(cameras_extrinsic_file)
  File "C:\Users\jtoil\gaussian-splatting\scene\colmap_loader.py", line 249, in read_extrinsics_text
    with open(path, "r") as fid:
FileNotFoundError: [Errno 2] No such file or directory: 'C:\\Users\\jtoil\\gaussian-splatting\\data\\standard\\sparse/0\\images.txt'
```

after converting by `convert python -s `, I run the train code and got some problem.
What's the problem??

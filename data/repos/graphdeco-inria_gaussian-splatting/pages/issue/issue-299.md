---
title: 'OSError: [Errno 24] Too many open files '
type: issue
slug: issue-299
createdAt: '2023-10-10T07:23:59Z'
number: 299
state: closed
labels: []
author: Ryan-ZL-Lin
assignees: []
comments: 4
created_at: '2023-10-10T07:23:59Z'
closed_at: '2023-10-10T19:12:27Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/299'
---
# OSError: [Errno 24] Too many open files 

**State**: closed | **Labels**: none
**Author**: Ryan-ZL-Lin | **Comments**: 4

Hello 3DGS fellow
I tried to run `python train.py` for 18866 images on my locallaptop with 12GB VRAM and got the following error, has anyone encounntered the same error before?

> (gaussian_splatting) C:\Users\lzlal\gaussian_splatting>python train.py -s data/BCA_L2_center_R1 --data_device cpu
> Optimizing
> Output folder: ./output/1e1a8541-2 [10/10 15:14:12]
> Tensorboard not available: not logging progress [10/10 15:14:12]
> Reading camera 8190/18866Traceback (most recent call last):
>   File "train.py", line 216, in <module>
>   File "train.py", line 35, in training
>   File "C:\Users\lzlal\gaussian_splatting\scene\__init__.py", line 44, in __init__
>   File "C:\Users\lzlal\gaussian_splatting\scene\dataset_readers.py", line 145, in readColmapSceneInfo
>   File "C:\Users\lzlal\gaussian_splatting\scene\dataset_readers.py", line 99, in readColmapCameras
>   File "C:\Users\lzlal\.conda\envs\gaussian_splatting\lib\site-packages\PIL\Image.py", line 3227, in open
> OSError: [Errno 24] Too many open files: 'C:\\Users\\lzlal\\gaussian_splatting\\data\\BCA_L2_center_R1\\images\\frame_07404.jpg'

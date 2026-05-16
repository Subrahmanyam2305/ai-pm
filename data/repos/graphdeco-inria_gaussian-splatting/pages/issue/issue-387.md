---
title: Some questions about the point initialization for the NeRF-synthetic dataset
type: issue
slug: issue-387
createdAt: '2023-10-25T15:45:52Z'
number: 387
state: open
labels: []
author: yzslab
assignees: []
comments: 5
created_at: '2023-10-25T15:45:52Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/387'
---
# Some questions about the point initialization for the NeRF-synthetic dataset

**State**: open | **Labels**: none
**Author**: yzslab | **Comments**: 5

Hi, for the NeRF-synthetic dataset, I found that the RGB value of the points are not generated randomly directly, instead, it generate random coefficients first, then the invoke `SH2RGB` convert to RGB: https://github.com/graphdeco-inria/gaussian-splatting/blob/f11001b46c5c73a0a7d553353c898efd68412abe/scene/dataset_readers.py#L240-L244

The RGB value initialized by this way are identical, as the image show below: 
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/564361/67570d11-0f8b-45e0-b16f-920c87aae9bf)


I tried to initialize RGB randomly directly, ranther than via `SH2RGB`, but it will produce artifacts/floaters around the scene:
```python
...
rgb = np.asarray(np.random.random((num_pts, 3)))
pcd = BasicPointCloud(points=xyz, colors=rgb, normals=np.zeros((num_pts, 3)))
scene_info = SceneInfo(point_cloud=pcd, ...)
...
```


Comparation (train in black background, render in white background):
| via `SH2RGB`, identical RGB | directly, random RGB |
| --- | --- |
| <video src="https://github.com/graphdeco-inria/gaussian-splatting/assets/564361/29e35ac7-1448-4cd2-a588-76719c60f575"> | <video src="https://github.com/graphdeco-inria/gaussian-splatting/assets/564361/236fe743-4525-4bda-a8cc-097d19593361"> |



I want to ask:
* Is the identical RGB value of the points your expected result?
* Is the "random Gaussians" mentioned by the paper include random RGB color?: 
>we can achieve state-of-the-art results even with random initialization: we start training from 100K uniformly random Gaussians inside a volume that encloses the scene bounds
* Do you have any idea that why random RGB value will produce artifacts/floaters?


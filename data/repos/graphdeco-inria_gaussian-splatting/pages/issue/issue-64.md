---
title: Loading colmap datasets with RGBA images
type: issue
slug: issue-64
createdAt: '2023-07-29T21:51:57Z'
number: 64
state: closed
labels: []
author: henrypearce4D
assignees: []
comments: 5
created_at: '2023-07-29T21:51:57Z'
closed_at: '2023-07-31T15:53:33Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/64'
---
# Loading colmap datasets with RGBA images

**State**: closed | **Labels**: none
**Author**: henrypearce4D | **Comments**: 5

Hi,
I would like to know if loading colmap datasets with RGBA images is possible and how will training handle if the areas that have transparency are different in different images? Meaning, will areas that have transparency be treated as if the pixels are black or will they be treated like the images are cropped, and that area is not used as part of training at all? 

From what I can see, if say I have added a mask at the lower edge of an image to mask out the blur from poor depth of field, this is creating black bars in the data from those angles, yet for the synthetic nerf datasets those areas are treated as transparency, really I would want those areas to not influence the scene at all.


I think this is the section for the colmap camera loader in the dataset_readers.py;
https://github.com/graphdeco-inria/gaussian-splatting/blob/main/scene/dataset_readers.py#L68
`def readColmapCameras(cam_extrinsics, cam_intrinsics, images_folder):`

And I think this is the section synthetic nerf datasets that has RGBA images.
https://github.com/graphdeco-inria/gaussian-splatting/blob/main/scene/dataset_readers.py#L216
`def readNerfSyntheticInfo(path, white_background, eval, extension=".png"):`

The synthetic nerf reader has extra options there defining the background and extension, if this what informs trainign what to do with transparency? Are these options available for the colmap data reader, are they already implemented in some way?




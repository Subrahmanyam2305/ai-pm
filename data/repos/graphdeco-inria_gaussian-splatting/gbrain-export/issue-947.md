---
title: '"Same image size" requirement'
type: issue
tags:
  - issue
---
# "Same image size" requirement

**State**: open | **Labels**: none
**Author**: bo-rc | **Comments**: 2

Why this [assert](https://github.com/nyu-systems/Grendel-GS/blob/main/utils/camera_utils.py#L27) is needed?:
```python
def loadCam(args, id, cam_info, decompressed_image=None, return_image=False):
    orig_w, orig_h = cam_info.width, cam_info.height
    assert (
        orig_w == utils.get_img_width() and orig_h == utils.get_img_height()
    ), "All images should have the same size. "
```

The original GS repo does not have this requirement, (see [here](https://github.com/graphdeco-inria/gaussian-splatting/blob/main/utils/camera_utils.py#L20)) so it supports subfolders of images with different image sizes.
```python
def loadCam(args, id, cam_info, resolution_scale, is_test_dataset):
    image = Image.open(cam_info.image_path)

```


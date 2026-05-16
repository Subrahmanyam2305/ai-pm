---
title: Novel View Synthesis from render.py
type: issue
slug: issue-984
createdAt: '2024-09-10T17:47:13Z'
number: 984
state: closed
labels: []
author: MilesMena
assignees: []
comments: 4
created_at: '2024-09-10T17:47:13Z'
closed_at: '2024-09-12T17:45:52Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/984'
---
# Novel View Synthesis from render.py

**State**: closed | **Labels**: none
**Author**: MilesMena | **Comments**: 4

I would like to render a novel view using render.py. I've been able to render training images, but I need to render the gaussians from views unseen in training. I've tried adjusting the 'Camera' object that is created from a training image and lives in a 'Scene' object. In particular, I've adjusted the camera's 'full_proj_transform' and 'world_view transform', but this doesn't seem to move to a novel view. Instead of adjusting the 'full_proj_transform' and 'world_view_transform', I'm going to initialize my own Camera object with similar 'R' and 'T' values.

I'd appreciate if someone could explain what each of the parameters of 'Camera' Mean:

```
class Camera(nn.Module):
    def __init__(self, resolution, colmap_id, R, T, FoVx, FoVy, depth_params, image, invdepthmap,
                 image_name, uid,
                 trans=np.array([0.0, 0.0, 0.0]), scale=1.0, data_device = "cuda",
                 train_test_exp = False, is_test_dataset = False, is_test_view = False
                 ):
```


I'm a bit confused by 'image' and 'image_name', because why would the function 'render' require a previous image if it's creating novel views from a location and orientation.

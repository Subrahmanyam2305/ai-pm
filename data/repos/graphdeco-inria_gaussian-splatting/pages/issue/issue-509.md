---
title: camera extri problem in cameras.json
type: issue
slug: issue-509
createdAt: '2023-11-30T14:26:01Z'
number: 509
state: open
labels: []
author: bo233
assignees: []
comments: 6
created_at: '2023-11-30T14:26:01Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/509'
---
# camera extri problem in cameras.json

**State**: open | **Labels**: none
**Author**: bo233 | **Comments**: 6

Thank you for your awesome work! When I write a dataloader for my own data, I meet some problems about c2w and w2c.

To my knowledge, the code used in the system is all w2c. However, when outputting cameras.json, the function converts the camera parameters inputted by the camera to w2c. Does this mean that the input of this function is c2w? In my understanding, it should be w2c as input.

```python
def camera_to_JSON(id, camera : Camera):
    Rt = np.zeros((4, 4))
    Rt[:3, :3] = camera.R.transpose()
    Rt[:3, 3] = camera.T
    Rt[3, 3] = 1.0

    W2C = np.linalg.inv(Rt) # NOTE: why inv is w2c
    pos = W2C[:3, 3]
    rot = W2C[:3, :3]
    serializable_array_2d = [x.tolist() for x in rot]
    camera_entry = {
        'id' : id,
        'img_name' : camera.image_name,
        'width' : camera.width,
        'height' : camera.height,
        'position': pos.tolist(),
        'rotation': serializable_array_2d,
        'fy' : fov2focal(camera.FovY, camera.height),
        'fx' : fov2focal(camera.FovX, camera.width)
    }
    return camera_entry
```

Is there something I make a mistake? Can you help me to solve the problem? Thank you.

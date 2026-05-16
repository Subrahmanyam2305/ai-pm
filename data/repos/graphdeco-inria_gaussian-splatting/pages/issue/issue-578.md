---
title: How to render orthographic projection views?
type: issue
slug: issue-578
createdAt: '2023-12-26T12:06:56Z'
number: 578
state: open
labels: []
author: haksorus
assignees: []
comments: 25
created_at: '2023-12-26T12:06:56Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/578'
---
# How to render orthographic projection views?

**State**: open | **Labels**: none
**Author**: haksorus | **Comments**: 25

Hello!
I would like to render some ortho-views of my scene using Orthographic projection (https://en.wikipedia.org/wiki/Orthographic_projection).

For this purpose, I changed the **getProjectionMatrix()** function according to the Orthographic projection matrix:
<img width="392" alt="image" src="https://github.com/graphdeco-inria/gaussian-splatting/assets/69139386/bc78529d-74fd-42e8-b7ab-24ac379aa9e7">

```Python
def getProjectionMatrix(znear, zfar, fovX, fovY):
    tanHalfFovY = math.tan((fovY / 2))
    tanHalfFovX = math.tan((fovX / 2))

    top = tanHalfFovY * znear
    bottom = -top
    right = tanHalfFovX * znear
    left = -right

    P = torch.zeros(4, 4)

    z_sign = 1.0

    P[0, 0] = 2.0 / (right - left)
    P[0, 3] = - (right + left) / (right - left)
    P[1, 1] = 2.0 / (top - bottom)
    P[1, 3] = - (top + bottom) / (top - bottom)
    P[2, 2] = -2.0 / (zfar - znear)
    P[2, 3] = - (zfar + znear)/(zfar - znear)
    P[3, 3] = z_sign

    return P
```

But as a result, I always get a **black picture**
What could be done to solve this problem?


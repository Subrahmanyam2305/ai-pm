---
title: Bug in getProjectionMatrix
type: issue
tags:
  - issue
---
# Bug in getProjectionMatrix

**State**: open | **Labels**: none
**Author**: ansj11 | **Comments**: 0

I want to render a image that optical axis is not pass throuh the image center, so I changed code in getProjectionMatrix to input left, right, top and bottom. But I find a minor bug that causes the image not align with screen in certain situations which bottom != -top or left != -right. 

```
    P[0, 0] = 2.0 * znear / (right - left)
    P[1, 1] = 2.0 * znear / (top - bottom)
    P[0, 2] = (right + left) / (right - left)
    P[1, 2] = (top + bottom) / (top - bottom)
    P[3, 2] = z_sign
    P[2, 2] = z_sign * zfar / (zfar - znear)
    P[2, 3] = -(zfar * znear) / (zfar - znear)
```
I changed the code to follow and solved the problem

```
    P[0, 0] = 2.0 * znear / (right - left)
    P[1, 1] = 2.0 * znear / (top - bottom)
    P[0, 2] = (right + left) / (right - left) * (-z_sign)
    P[1, 2] = (top + bottom) / (top - bottom) * (-z_sign)
    P[3, 2] = z_sign
    P[2, 2] = z_sign * zfar / (zfar - znear)
    P[2, 3] = -(zfar * znear) / (zfar - znear)
```

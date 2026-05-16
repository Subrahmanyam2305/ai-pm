---
title: Some bugs in getProjectionMatrix()
type: issue
slug: issue-628
createdAt: '2024-01-23T08:40:27Z'
number: 628
state: closed
labels: []
author: chenguolin
assignees: []
comments: 2
created_at: '2024-01-23T08:40:27Z'
closed_at: '2024-02-09T22:39:59Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/628'
---
# Some bugs in getProjectionMatrix()

**State**: closed | **Labels**: none
**Author**: chenguolin | **Comments**: 2

It seems that there are some bugs in `getProjectionMatrix()` according to http://www.songho.ca/opengl/gl_projectionmatrix.html.

I understand that we never use the normalized z value anywhere, but it would be better to learn from the source code if these bugs could be fixed.

https://github.com/graphdeco-inria/gaussian-splatting/blob/2eee0e26d2d5fd00ec462df47752223952f6bf4e/utils/graphics_utils.py#L51-L70

As far as I understand, the last 2 lines should be:
```python
P[2, 2] = z_sign * (z_far + z_near) / (z_far - z_near)
P[2, 3] = -(2 * z_far * z_near) / (z_far - z_near)
```

Please let me know if I am wrong. Thanks!

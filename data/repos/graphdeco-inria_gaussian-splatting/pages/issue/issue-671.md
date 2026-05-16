---
title: about projection_matrix
type: issue
slug: issue-671
createdAt: '2024-02-22T14:37:43Z'
number: 671
state: open
labels: []
author: windkiss5
assignees: []
comments: 9
created_at: '2024-02-22T14:37:43Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/671'
---
# about projection_matrix

**State**: open | **Labels**: none
**Author**: windkiss5 | **Comments**: 9

Hello author, thank you very much for your work. The code is very concise and elegant. I have a small question to ask you about projection matrices. Most of the camera reference matrices I come into contact with are like this(not like opengl's) :
`[[f_x, 0, u_0], [0, f_y, v_0], [0, 0, 1]]. `
![图片](https://github.com/nerfstudio-project/gsplat/assets/34028241/4cc3747c-ac7c-45cf-9b53-6681be3f5672)

If I manually specify a 'zfar', refer to your code in https://github.com/graphdeco-inria/gaussian-splatting/blob/d9fad7b3450bf4bd29316315032d57157e23a515/utils/graphics_utils.py#L51

can I directly convert it to 
```
[2.0 * znear/W, 0.0, 0.0, 0.0]
[0.0, 2.0 * znear/H, 0.0, 0.0],
[0.0, 0.0, f/(f - n), -f * n/(f - n)]
```
?

So, I understand 'znear' as focal length. Is this process correct?



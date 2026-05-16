---
title: How does cuda code work when rasterization is performed ?
type: issue
slug: issue-989
createdAt: '2024-09-15T08:00:08Z'
number: 989
state: open
labels: []
author: jingyuzhao1010
assignees: []
comments: 3
created_at: '2024-09-15T08:00:08Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/989'
---
# How does cuda code work when rasterization is performed ?

**State**: open | **Labels**: none
**Author**: jingyuzhao1010 | **Comments**: 3

Hi,
Thanks a lot for sharing your great work. I have some questions about the process of differentiable gaussian rasterization.
1.
![image](https://github.com/user-attachments/assets/42e23ed0-156c-4fbb-afae-68304372fe9c)
What's the meaning of "from . import _C" ? Is "_C" refer to the gaussian rasterization folder containing cuda code?
2.
![image](https://github.com/user-attachments/assets/52339597-138a-472b-8785-f695fc813954)
Which file in the above rasterize_gaussians folder containing cuda code should I look for the corresponding **rasterize_gaussians** function when I perform rasterization, running the code to the line `num_rendered, color, objects, radii, geomBuffer, binningBuffer, imgBuffer = _C.rasterize_gaussians(*args)`?
3.
![image](https://github.com/user-attachments/assets/994d06c1-1b2e-4fcc-946d-35b633851de9)
There are too many code files in this folder, do they have any **order of execution**, I don't know where to start reading them.
And how is this cuda code connected to the corresponding parts of python, is it by the way in question 1?
4. I am new in this field. I would like to add a new attribute to the Gaussian and modify the code in the rasterization section accordingly, which file in cuda would you recommend to start with?

Sorry for asking so many questions, looking forward to your reply！
My best regards

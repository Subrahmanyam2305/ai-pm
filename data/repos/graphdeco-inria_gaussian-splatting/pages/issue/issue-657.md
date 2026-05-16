---
title: Question on the use of GT poses directly into 3DGS
type: issue
slug: issue-657
createdAt: '2024-02-15T11:59:24Z'
number: 657
state: closed
labels: []
author: leblond14u
assignees: []
comments: 3
created_at: '2024-02-15T11:59:24Z'
closed_at: '2024-11-27T08:44:50Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/657'
---
# Question on the use of GT poses directly into 3DGS

**State**: closed | **Labels**: none
**Author**: leblond14u | **Comments**: 3

Hi GS-ers,

I'm trying to get a gaussian splat of the [ICL NUIM](http://redwood-data.org/indoor/dataset.html) dataset. 
I want to use the `ground truth path` (so without COLMAP) and the existent `.ply` point-cloud that comes with the dataset scenes.
From what I understood there is an extra transformation to apply to my ground truth path for it to comply to the COLMAP format. 
I found one in the `scene/dataset_reader.py` in `readCamerasFromTransforms()` :
```python
# NeRF 'transform_matrix' is a camera-to-world transform
            c2w = np.array(frame["transform_matrix"])
            # change from OpenGL/Blender camera axes (Y up, Z back) to COLMAP (Y down, Z forward)
            c2w[:3, 1:3] *= -1

            # get the world-to-camera transform and set R, T
            w2c = np.linalg.inv(c2w)
            R = np.transpose(w2c[:3,:3])  # R is stored transposed due to 'glm' in CUDA code
            T = w2c[:3, 3]
```
However the path still doesn't seem right after the transformation ... 
Is there something I am missing ?

Thanks for your help,
Best regards :)




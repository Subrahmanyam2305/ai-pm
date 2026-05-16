---
title: Issue of Loading Gaussians for Fine-Tuning.
type: issue
slug: issue-807
createdAt: '2024-05-13T07:00:56Z'
number: 807
state: closed
labels: []
author: ZhiyeTang
assignees: []
comments: 8
created_at: '2024-05-13T07:00:56Z'
closed_at: '2024-05-24T13:11:13Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/807'
---
# Issue of Loading Gaussians for Fine-Tuning.

**State**: closed | **Labels**: none
**Author**: ZhiyeTang | **Comments**: 8

Noticed that in `scene/__init__.py`, the class `Scene` receives a variable `load_iteration`, which seems to support fine-tuning. However, in the following lines:

```{Python}
if self.loaded_iter:
            self.gaussians.load_ply(os.path.join(self.model_path,
                                                           "point_cloud",
                                                           "iteration_" + str(self.loaded_iter),
                                                           "point_cloud.ply"))
        else:
            self.gaussians.create_from_pcd(scene_info.point_cloud, self.cameras_extent)
```
the `load_ply()` function does not set the variable `gaussians.max_radii2D` from the loaded `ply` file, making further training impossible. The question is, **how can I set this variable properly?** Seems that it cannot be simply parsed from the trained `ply` files.

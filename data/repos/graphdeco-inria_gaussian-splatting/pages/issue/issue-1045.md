---
title: A minor question
type: issue
slug: issue-1045
createdAt: '2024-11-02T08:36:07Z'
number: 1045
state: open
labels: []
author: M11pha
assignees: []
comments: 3
created_at: '2024-11-02T08:36:07Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1045'
---
# A minor question

**State**: open | **Labels**: none
**Author**: M11pha | **Comments**: 3

Hello, on the line 155 of `gaussian_model.py`, should `features[:, 3:, 1:] = 0.0` be `features[:, :3, 1:] = 0.0` instead?
```
def create_from_pcd(self, pcd : BasicPointCloud, cam_infos : int, spatial_lr_scale : float):
        self.spatial_lr_scale = spatial_lr_scale
        fused_point_cloud = torch.tensor(np.asarray(pcd.points)).float().cuda()
        fused_color = RGB2SH(torch.tensor(np.asarray(pcd.colors)).float().cuda())
        features = torch.zeros((fused_color.shape[0], 3, (self.max_sh_degree + 1) ** 2)).float().cuda()
        features[:, :3, 0 ] = fused_color
        features[:, 3:, 1:] = 0.0
```

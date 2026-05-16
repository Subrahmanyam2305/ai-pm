---
title: >-
  Coordinate system: How to interprete relationship between view direction and
  view dependent colors 
type: issue
slug: issue-593
createdAt: '2024-01-04T14:26:19Z'
number: 593
state: closed
labels: []
author: pknmax
assignees: []
comments: 0
created_at: '2024-01-04T14:26:19Z'
closed_at: '2024-07-28T18:52:01Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/593'
---
# Coordinate system: How to interprete relationship between view direction and view dependent colors 

**State**: closed | **Labels**: none
**Author**: pknmax | **Comments**: 0

How to interpret view direction and view dependent colors computation, in colmap camera system:

camera:
```
def __init__(self, uid, R, T, FoVx, FoVy, image_width, image_height):
        self.uid = uid
        self.R = R
        self.T = T
        self.FoVx = FoVx
        self.FoVy = FoVy
        self.image_width = image_width
        self.image_height = image_height
        self.projection_matrix = getProjectionMatrix(znear=0.01, zfar=100.0, fovX=FoVx, fovY=FoVy).transpose(0,1).cuda()
        self.world_view_transform = torch.tensor(getWorld2View2(R, T, np.array([0,0,0]), 1.0)).transpose(0, 1).cuda()
        self.full_proj_transform = (self.world_view_transform.unsqueeze(0).bmm(self.projection_matrix.unsqueeze(0))).squeeze(0)
        self.camera_center = self.world_view_transform.inverse()[3, :3]
```
        
view dependent color  computation:
```
shs_view = pc.get_features.transpose(1, 2).view(-1, 3, (pc.max_sh_degree+1)**2)
dir_pp = (pc.get_xyz - viewpoint_camera.camera_center.repeat(pc.get_features.shape[0], 1))
dir_pp_normalized = dir_pp/dir_pp.norm(dim=1, keepdim=True)
sh2rgb = eval_sh(pc.active_sh_degree, shs_view, dir_pp_normalized)
colors_precomp = torch.clamp_min(sh2rgb + 0.5, 0.0)
colors_list.append(colors_precomp[k].detach().cpu().numpy())
```
        
rotation matrix to eular angles (is it correct?):
 ```
 Rx = np.arctan2(-R[1, 2], R[2, 2])
 Ry = np.arcsin(R[0, 2])
 Rz = np.arctan2(-R[1, 0], R[0, 0])
     
```
i want to tag camera pose and respective view dependent color of gaussian, how i can identify this relationship?
I find changes in Rx, Ry and Rz very nonintuitive,

suppose I am facing the object, and moving the camera up then down, then moved to the right from current position and then moving the camera up then down;
then how should  Rx, Ry and Rz change?

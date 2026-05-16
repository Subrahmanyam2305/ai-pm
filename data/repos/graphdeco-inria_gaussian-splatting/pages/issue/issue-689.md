---
title: >-
  Why the image rendered by GS pipeline is different from the one rendered by
  pyrender or using mvp matrix.
type: issue
slug: issue-689
createdAt: '2024-03-05T13:35:31Z'
number: 689
state: open
labels: []
author: y6216886
assignees: []
comments: 0
created_at: '2024-03-05T13:35:31Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/689'
---
# Why the image rendered by GS pipeline is different from the one rendered by pyrender or using mvp matrix.

**State**: open | **Labels**: none
**Author**: y6216886 | **Comments**: 0

To be clear, when i use the code 
` viewpoint_cam  = Camera(c2w = batch['c2w'][id],FoVy = batch['fovy'][id],height = batch['height'],width = batch['width'])
 render_pkg = render(viewpoint_cam, self.gaussian, self.pipe, renderbackground)
 image, viewspace_point_tensor, radii = render_pkg["render"], render_pkg["viewspace_points"], render_pkg["radii"]`

I will get a image like this 
![it0_train_pose](https://github.com/graphdeco-inria/gaussian-splatting/assets/38683390/a4ccba2d-44c9-4881-9103-c6a845e8f73d)


However, when I use pyrender to generate image using code 
` self.nc.camera.yfov=batch['fovy'][id]
  self.scene_smplx.set_pose(self.nc, pose=batch['c2w'][id].cpu().numpy())
  depth_smplx = self.renderer_smplx.render(self.scene_smplx, flags=pyrender.RenderFlags.DEPTH_ONLY)`

or using MVP matrix to project 3d points to image directly using code
`points = self.points3D @ mvp.T  # [18, 4]
 points = points[:, :3] / points[:, 3:]  # NDC in [-1, 1]
 xs = (points[:, 0] + 1) / 2 * H  # [18]
 ys = (points[:, 1] + 1) / 2 * W  # [18]`
I get images like this, 
![it0_depth_smplx](https://github.com/graphdeco-inria/gaussian-splatting/assets/38683390/5d66cce5-296f-41d5-8336-2894a42318f8)
![it0_skeleton](https://github.com/graphdeco-inria/gaussian-splatting/assets/38683390/01d711ce-8f57-4807-b1fb-2ee6610599de)
It is clear that, unlike the first image, the second and third images seem to move horizontally.
Do you have any idea what is happening? thanks a lot!


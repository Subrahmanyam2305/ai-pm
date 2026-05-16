---
title: Project a pixel accurately to 3D
type: issue
slug: issue-1254
createdAt: '2025-07-13T01:13:49Z'
number: 1254
state: open
labels: []
author: ali-john
assignees: []
comments: 4
created_at: '2025-07-13T01:13:49Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1254'
---
# Project a pixel accurately to 3D

**State**: open | **Labels**: none
**Author**: ali-john | **Comments**: 4

Hi all,

I'm currently working on a project where I need to project a set of target pixels (those selected based on certain error metrics) into 3D space. The idea is to estimate their 3D locations and then retrieve nearby Gaussians within a certain radius. Since I have both camera intrinsics and extrinsics, my approach is to invert the standard projection pipeline — i.e., use the known pixel coordinates and depth values to back-project into 3D world coordinates.

Here's the function I'm using for this:

```
def _project_depth(self, u: int, v: int, depth: float, camera) -> np.ndarray:
        if depth <= 0:
          return None
  
        W, H = camera.image_width, camera.image_height
        #  intrinsics 
        fy =  fov2focal(camera.FoVy, camera.image_height)
        fx = fov2focal(camera.FoVx, camera.image_width)
        cx, cy = W/2.0, H/2.0

        # camera space
        x_cam = (u - cx) * depth / fx
        y_cam = -(v - cy) * depth / fy
        z_cam = -depth

        # to homogeneous and world
        cam_coords = torch.tensor([x_cam, y_cam, z_cam, 1.0],
                                dtype=torch.float32,
                                device=camera.data_device)
        cam_to_world = camera.world_view_transform.inverse().to(torch.float32)
        world = cam_to_world @ cam_coords
        return world[:3].cpu().numpy()
```

However, I'm noticing that the 3D points produced by this projection (shown in gray in [this figure](https://drive.google.com/file/d/13IPAjuAmpdtyRMFWaTW1KorrpnkMA4OZ/view?usp=sharing)) are significantly misaligned from the actual Gaussians (shown in blue). I expected them to land close to the surface of the scene (where Gaussians are located), but instead they're often far off.

After some investigation, I suspect the problem may lie in the depth values I'm using. I'm currently extracting them from the Gaussian `renderer`. Looking into the `forward.cu` code, I noticed the depth is computed as: `expected_invdepth += depths[collected_id[j]] * alpha * T;` 
This is an alpha-blended inverse depth, which may not represent the true surface depth along the ray. I also experimented with using the depth of the first Gaussian hit with `opacity > 0.1`. That improved the projection a bit, but the result is still inaccurate.

At this point, I suspect that I may either be:

- Misinterpreting the depth values from the renderer,

- Missing a correction in the transformation chain, or

- Misaligning coordinate conventions (e.g., sign conventions, handedness, etc.).

I'd really appreciate any insights or suggestions. Have I misunderstood how to derive true surface depth from the renderer? Or is there an error in how I back-project pixels into world space?


Thanks in advance.

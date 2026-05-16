---
title: Negative value in color
type: issue
slug: issue-537
createdAt: '2023-12-09T11:36:36Z'
number: 537
state: open
labels: []
author: zhou745
assignees: []
comments: 6
created_at: '2023-12-09T11:36:36Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/537'
---
# Negative value in color

**State**: open | **Labels**: none
**Author**: zhou745 | **Comments**: 6

Recently, I am playing with the Gsp raster, I find out the rendered image can have an absurd negative color value(-1e+23). May I ask why is this happening and how to fix this?

The following is my testing code:

#testing the gsp raster
import torch
import math
from diff_gaussian_rasterization import GaussianRasterizationSettings, GaussianRasterizer
import numpy as np
from utils.graphics_utils import getWorld2View2, getProjectionMatrix
import cv2


def main():

    device = torch.device("cuda:0")
    #parameters
    image_height = 512
    image_width = 512
    Fx = 1024
    Fy = 1024

    fovx = 2*math.atan(image_width/(2*Fx))
    fovy = 2*math.atan(image_height/(2*Fy))
    tanfovx = math.tan(fovx * 0.5)
    tanfovy = math.tan(fovy * 0.5)

    #raster para
    bg_color = torch.tensor([1, 1, 1], dtype=torch.float32, device=device)
    scaling_modifier = 1.0

    trans = np.array([0.0, 0.0, 0.0])
    R = np.array([[1,0,0],
                      [0,1,0],
                      [0,0,1]],dtype=np.float32).transpose(0,1)    #w2c rotation matrix
    T = np.array([0.,0.,2.0],dtype=np.float32)
    scale = 1.0
    zfar = 4.0  # zfar only consider scenery of 4 meters
    znear = 0.01

    world_view_transform = torch.tensor(getWorld2View2(R, T, trans, scale)).transpose(0, 1).to(device)
    projection_matrix = getProjectionMatrix(znear=znear, zfar=zfar, fovX=fovx,
                                                 fovY=fovy).transpose(0, 1).to(device)
    full_proj_transform = (
        world_view_transform.unsqueeze(0).bmm(projection_matrix.unsqueeze(0))).squeeze(0)
    camera_center = world_view_transform.inverse()[3, :3]
    #color parameters
    active_sh_degree = 0
    debug = False
    #set the cuda raster
    raster_settings = GaussianRasterizationSettings(
        image_height=int(image_height),
        image_width=int(image_width),
        tanfovx=tanfovx,
        tanfovy=tanfovy,
        bg=bg_color,
        scale_modifier=scaling_modifier,
        viewmatrix=world_view_transform,
        projmatrix=full_proj_transform,
        sh_degree=active_sh_degree,
        campos=camera_center,
        prefiltered=False,
        debug=debug
    )
    rasterizer = GaussianRasterizer(raster_settings=raster_settings)

    #create the gsp pc for raster
    #a cude of size 1m center at 0,0,0
    Temp = 0.2

    size = 0.5
    step = 128
    xs = torch.linspace(-size, size, steps=step)
    ys = torch.linspace(-size, size, steps=step)
    zs = torch.linspace(-size, size, steps=step)
    x, y, z = torch.meshgrid(xs, ys, zs, indexing='xy')
    x = x.contiguous().view(-1, 1)
    y = y.contiguous().view(-1, 1)
    z = z.contiguous().view(-1, 1)
    xyz_idx = torch.cat([x, y, z], dim=-1)
    xyz_idx = xyz_idx.to(device)

    #get xyz
    means3D = xyz_idx
    #get opacity
    opacity = torch.sigmoid(-means3D.norm(dim=-1)).unsqueeze(-1)
    scales = (torch.ones_like(means3D)*0.01).to(device)
    shs = xyz_idx+0.5
    rotations = torch.zeros([scales.shape[0],4],dtype=torch.float32).to(device)
    rotations[:,0] = 1.

    #some more unsed
    means2D = torch.zeros_like(means3D, dtype=means3D.dtype, requires_grad=True, device=device) + 0
    cov3D_precomp = None

    #color precomp
    colors_precomp = None

    rendered_image, radii = rasterizer(
        means3D = means3D,
        means2D = means2D,
        shs = shs,
        colors_precomp = colors_precomp,
        opacities = opacity,
        scales = scales,
        rotations = rotations,
        cov3D_precomp = cov3D_precomp)

    print(rendered_image.shape)

    img = rendered_image.permute(1,2,0).detach().cpu().numpy()*255
    print(img.max(),img.min())
    filename = "test_img.png"
    cv2.imwrite(filename, img)
    print("finished rendering")

if __name__=="__main__":
    main()

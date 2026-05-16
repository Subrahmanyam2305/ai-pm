---
title: Questions on rendering (SIBR & .ply files)
type: issue
slug: issue-130
createdAt: '2023-08-27T05:07:44Z'
number: 130
state: closed
labels: []
author: smandava98
assignees: []
comments: 7
created_at: '2023-08-27T05:07:44Z'
closed_at: '2023-09-12T16:10:07Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/130'
---
# Questions on rendering (SIBR & .ply files)

**State**: closed | **Labels**: none
**Author**: smandava98 | **Comments**: 7

Hi. I have a couple questions around rendering.

Firstly, I'm on a cloud GPU that I am ssh-ed into. My machine is a MacBook Pro. I'm a bit confused on how to set this up so I can utilize SIBR locally as my cloud GPU does not have a display? Looking at the SIBR repo it is only available on Windows and Linux so I can't run it on my Macbook.

Secondly, I viewed the image renderings in my output folder and they look fine. But when I view the point_cloud.ply file and import it as a mesh in Meshlab, the output does not resemble a 3D scene representation of those images at all. Is there a better way to get a 3D point cloud representation of my scene alongside with _color_ and _texture_?

One note: The video I took is not particularly centered around an object but an entire scene and the camera moves around slightly (enough to render new views laterally but not enough to where the entire scene can be represented). Please let me know if this is an issue.

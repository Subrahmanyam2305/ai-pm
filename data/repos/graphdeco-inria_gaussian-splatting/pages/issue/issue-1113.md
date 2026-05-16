---
title: >-
  About colmap_id in camera class; Correspondence between colmap_id and order of
  images in SIBR Viewer.
type: issue
slug: issue-1113
createdAt: '2024-12-17T08:51:48Z'
number: 1113
state: open
labels: []
author: KenKobayashilax
assignees: []
comments: 1
created_at: '2024-12-17T08:51:48Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1113'
---
# About colmap_id in camera class; Correspondence between colmap_id and order of images in SIBR Viewer.

**State**: open | **Labels**: none
**Author**: KenKobayashilax | **Comments**: 1

Thanks for your great job!

This is not a question but a suggestion of improvement about initialization of colmap_id in Camera class.

When I use COLMAP dataset of single intrinsic parameter (I used [Deblur Nerf Dataset](https://drive.google.com/drive/folders/1_TkpcJnw504ZOWmgVTD7vWqPdzbk9Wx_)), all of colmap_id in scene.train_cameras and scene.test_cameras are set to 1.0.

This may cause a problem that we can't find the correspondences among viewpoints in code and those in SIBRviewer.

To solve this, I changed [gaussian-splatting/scene/dataset_readers.py](https://github.com/graphdeco-inria/gaussian-splatting/blob/54c035f7834b564019656c3e3fcc3646292f727d/scene/dataset_readers.py#L84) line 84 from `uid = intr.id` to `uid = extr.id`.
![スクリーンショット 2024-12-17 175124](https://github.com/user-attachments/assets/b1c1f9a0-0559-4e6a-b30b-e9081d44ee2c)

This change will enable to send information about image ids in colmap to Camera class as Camera.colmap_id.

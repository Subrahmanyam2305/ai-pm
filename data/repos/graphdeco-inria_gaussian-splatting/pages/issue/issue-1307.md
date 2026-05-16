---
title: my own COLMAP render failed
type: issue
slug: issue-1307
createdAt: '2026-01-15T03:09:38Z'
number: 1307
state: open
labels: []
author: zhangcz-ai
assignees: []
comments: 0
created_at: '2026-01-15T03:09:38Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1307'
---
# my own COLMAP render failed

**State**: open | **Labels**: none
**Author**: zhangcz-ai | **Comments**: 0

Hi~ I have my own COLMAP results in files such as cameras.txt, images.txt, and points3D.txt, along with the undistortion image data, but I don't have database.db. Then, I constructed my own input following the directory structure provided by the official instructions, and ran _python convert.py -s data --skip_matching_. After that, I ran _python train.py -s data_. When I finished, I used SIBR_gaussianViewer_app to view the rendered results. When I first opened the interface, everything looked normal, but as soon as I dragged the model, the textures became disordered. Why is this happening? How can I solve this problem? I‘m looking forward to your reply.
<location>
|---input
|   |---<image 0>
|   |---<image 1>
|   |---...
|---distorted
    |---sparse
        |---0
            |---...

<img width="1819" height="885" alt="Image" src="https://github.com/user-attachments/assets/2f03d1c4-817c-4793-b9e4-4a8f548df4a8" />

<img width="1814" height="886" alt="Image" src="https://github.com/user-attachments/assets/6806edf6-0bc9-413f-a4a5-eb3ba76e1174" />

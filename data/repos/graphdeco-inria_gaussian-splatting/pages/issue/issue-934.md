---
title: SIBR viewer does not work on ubuntu when specifying pretrained model path
type: issue
slug: issue-934
createdAt: '2024-08-17T05:25:11Z'
number: 934
state: open
labels: []
author: Masaya1109
assignees: []
comments: 3
created_at: '2024-08-17T05:25:11Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/934'
---
# SIBR viewer does not work on ubuntu when specifying pretrained model path

**State**: open | **Labels**: none
**Author**: Masaya1109 | **Comments**: 3

Hi, thank you for your awesome work.
After training a model, I used SIBR viewer to render the trained model, but it does not show anything.

![Screenshot from 2024-08-17 18-19-36](https://github.com/user-attachments/assets/2001e07b-3459-4209-95bf-af7a920a96ab)

Here is the output of the command line.

![Screenshot from 2024-08-17 18-21-27](https://github.com/user-attachments/assets/baa7878f-d317-4418-bf7f-404dff502510)

There are point cloud folder, cameras.json, cfg_args and input.ply which are needed to render trained model.

![Screenshot from 2024-08-17 14-15-55](https://github.com/user-attachments/assets/ce4c329c-fc81-4146-9755-8215e4c0b0cc)

I think the viewer is using CPU to render the trained model. Is this the problem?

![Screenshot from 2024-08-17 14-15-33](https://github.com/user-attachments/assets/d32997c6-26af-403a-9a12-6935aedb1e8b)


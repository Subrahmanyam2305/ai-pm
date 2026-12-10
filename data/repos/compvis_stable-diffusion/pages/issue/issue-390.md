---
title: Why downloading 1.59G file?
type: issue
slug: issue-390
createdAt: '2022-10-16T11:35:10Z'
number: 390
state: closed
labels: []
author: ulysses500
assignees: []
comments: 5
created_at: '2022-10-16T11:35:10Z'
closed_at: '2022-10-16T16:08:53Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/390'
---
# Why downloading 1.59G file?

**State**: closed | **Labels**: none
**Author**: ulysses500 | **Comments**: 5

I've installed Stable Diffusion on my PC, including the model, but when I start it, it seems to download a big file in the cache (see Downloading: 100% 1.59G/1.59G).

```
Loading model from mod/model-v1-4.ckpt
Global Step: 470000
UNet: Running in eps-prediction mode
CondStage: Running in eps-prediction mode
Downloading: "https://github.com/DagnyT/hardnet/raw/master/pretrained/train_liberty_with_aug/checkpoint_liberty_with_aug.pth" to /root/.cache/torch/hub/checkpoints/checkpoint_liberty_with_aug.pth
100% 5.10M/5.10M [00:02<00:00, 2.64MB/s]
Downloading: 100% 939k/939k [00:00<00:00, 1.09MB/s] 
Downloading: 100% 512k/512k [00:00<00:00, 760kB/s] 
Downloading: 100% 389/389 [00:00<00:00, 510kB/s]
Downloading: 100% 905/905 [00:00<00:00, 999kB/s]
Downloading: 100% 4.41k/4.41k [00:00<00:00, 4.47MB/s]
Downloading: 100% 1.59G/1.59G [09:00<00:00, 3.17MB/s]6100Z G [08:40<00:15, 3.38MB/s]
```

How can I prevent this to happen?

I'm using the function in a Docker image and I don't want to download this 1.59G file at each run.

See also: https://github.com/AUTOMATIC1111/stable-diffusion-webui/issues/1547

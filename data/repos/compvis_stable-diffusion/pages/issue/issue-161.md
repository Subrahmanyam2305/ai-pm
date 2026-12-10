---
title: 'RuntimeError: Found no NVIDIA driver on your system.'
type: issue
slug: issue-161
createdAt: '2022-09-01T22:22:57Z'
number: 161
state: open
labels: []
author: ThreeTwoBravo
assignees: []
comments: 4
created_at: '2022-09-01T22:22:57Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/161'
---
# RuntimeError: Found no NVIDIA driver on your system.

**State**: open | **Labels**: none
**Author**: ThreeTwoBravo | **Comments**: 4

Running stable diffusion locally with Ubuntu1804/WSL2 on windows 10 21H2 (19044.1288). Have a RTX3090 with latest drives installed.

When I run a prompt is starts downloading:
![image](https://user-images.githubusercontent.com/50957740/188022253-bbf9902a-8d55-49b0-824d-a1762a1d5c57.png)


It then stops with RuntimeError: Found no NVIDIA driver on your system.
![image](https://user-images.githubusercontent.com/50957740/188022397-76e177cd-2060-4d37-af70-9982a7af0db2.png)

Do I need to install the CUDA toolkit for WSL2 from here? I did notice the toolkit was included in the ldm environment package 
https://docs.nvidia.com/cuda/wsl-user-guide/index.html#setting-up-linux-dev-env

Thanks for any help


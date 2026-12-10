---
title: Any optimization for OSX with an AMD Radeon Pro 5500 XTset up?
type: issue
slug: issue-569
createdAt: '2023-01-10T04:14:33Z'
number: 569
state: open
labels: []
author: samcahill87
assignees: []
comments: 0
created_at: '2023-01-10T04:14:33Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/569'
---
# Any optimization for OSX with an AMD Radeon Pro 5500 XTset up?

**State**: open | **Labels**: none
**Author**: samcahill87 | **Comments**: 0

Running stable diffusion locally off my 2020 imac and am trying to figure out if there's a way to optimize to my AMD card for faster renders / higher resolutions. Newbie here so apologies if this is a dumb question!

When I load the app I get these issues, which I assume are because I don't have a NVIDIA GPU (correct me if I am wrong)

################################################################
Launching launch.py...
################################################################
Python 3.10.9 (v3.10.9:1dd9be6584, Dec  6 2022, 14:37:36) [Clang 13.0.0 (clang-1300.0.29.30)]
Commit hash: 3fe9e9e54dcfc41d7c5ee6976f83b0de29fd3dda
Installing requirements for Web UI
Launching Web UI with arguments: --no-half --use-cpu interrogate


**No module 'xformers'. Proceeding without it.
Warning: caught exception 'Torch not compiled with CUDA enabled', memory monitor disabled**


LatentDiffusion: Running in eps-prediction mode
DiffusionWrapper has 859.52 M params.
Loading weights [06c50424] from /Users/sam/stable-diffusion-webui/models/Stable-diffusion/sd-v1-4-full-ema.ckpt
Applying cross attention optimization (InvokeAI).
Model loaded.
Running on local URL:  http://127.0.0.1:7860



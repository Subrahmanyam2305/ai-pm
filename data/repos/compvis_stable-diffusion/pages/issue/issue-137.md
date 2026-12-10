---
title: Dependencies and requirements.txt need to be clearly outlined.
type: issue
slug: issue-137
createdAt: '2022-08-30T23:24:49Z'
number: 137
state: closed
labels: []
author: torrinworx
assignees: []
comments: 1
created_at: '2022-08-30T23:24:49Z'
closed_at: '2022-08-30T23:26:54Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/137'
---
# Dependencies and requirements.txt need to be clearly outlined.

**State**: closed | **Labels**: none
**Author**: torrinworx | **Comments**: 1

I don't know if I'm completely missing something here but there are no dependencies listed like what version of Python, Pip, or any of the modules that are used in this repository. If it does exist can someone please point me in the right direction? I've made this requirements.txt for the current version:

```
academictorrents==2.3.3
albumentations==1.2.1
clip==0.2.0
diffusers==0.2.4
einops==0.4.1
fire==0.4.0
imwatermark==0.0.2
ipython==8.4.0
ipywidgets==8.0.1
kornia==0.6.7
natsort==8.1.0
numpy==1.23.2
omegaconf==2.2.3
opencv_python==4.6.0.66
packaging==21.3
Pillow==9.2.0
protobuf==4.21.5
pudb==2022.1.2
pytorch_lightning==1.7.3
PyYAML==6.0
scann==1.2.7
scipy==1.9.1
setuptools==58.1.0
torch==1.12.1+cu116
torchvision==0.13.1
tqdm==4.64.0
transformers==4.21.2
```

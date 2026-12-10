---
title: diffusions/ddpm.py is Causing ImportError
type: issue
slug: issue-453
createdAt: '2022-11-03T00:06:09Z'
number: 453
state: open
labels: []
author: visoutre
assignees: []
comments: 1
created_at: '2022-11-03T00:06:09Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/453'
---
# diffusions/ddpm.py is Causing ImportError

**State**: open | **Labels**: none
**Author**: visoutre | **Comments**: 1

Yesterday users of my Colab mentioned the scripts stopped working and based on a discussion on [AUTOMATIC1111/[stable-diffusion-webui](https://github.com/AUTOMATIC1111/stable-diffusion-webui)](https://github.com/AUTOMATIC1111/stable-diffusion-webui/discussions/4111)
 they determined it had something to do with the pytorch_lightning library. 

In the ddpm.py script, line 19 is the one causes the error and if I replace that line with this code the Colab / scripts all work:
`from pytorch_lightning.utilities.rank_zero import rank_zero_only`

I'm not sure of the proper protocol for updating these sorts of scripts, but it seems Stable Diffusion users depend on these a lot, so any idea on how we can get this fixed here would be awesome, thank you!

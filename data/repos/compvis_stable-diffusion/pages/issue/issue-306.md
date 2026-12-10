---
title: 'Output Filename Argument '
type: issue
slug: issue-306
createdAt: '2022-09-21T04:22:36Z'
number: 306
state: open
labels: []
author: MasterJames
assignees: []
comments: 0
created_at: '2022-09-21T04:22:36Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/306'
---
# Output Filename Argument 

**State**: open | **Labels**: none
**Author**: MasterJames | **Comments**: 0

Not sure if there is an expected or super class behaviour for setting the name of the output file?

I want only single no grid and got those set to just use --skip_save and not --skip_grid. maybe if both a warning nothing will happen or drop the Seed value from the filename option as well as having the behaviour of if both skip flags you just stop appending the seed. 
Maybe my code is doing something wrong but normally there is an --image_file I think for the output. It could be that means do only a single no grid and DO NOT append the Seed Value?!

Anyway I get "<space>"seedValue.png appended to the filename, which is abnormal function to all others in my experience. 
I looked through the documentation and saw little about setting the name of the single file implicitly or how to toggle off the appending of the seed value to the output filename.

Note: It seems odd that it is called --image_file instead of --output_image so I would just do both as output filename behavior.

Also I have no Condo, i do_ however have pip installed.
After Installing Cuda 11.7
```
pip install torch torchvision torchaudio --extra-index-url https://download.pytorch.org/whl/cu116
pip install omegaconf
pip install einops
pip install pytorch_lightning
pip install k_diffusion
pip install git+https://github.com/crowsonkb/k-diffusion/



```


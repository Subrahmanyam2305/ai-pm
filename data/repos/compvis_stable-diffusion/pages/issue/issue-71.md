---
title: Keep getting Rickrolled
type: issue
slug: issue-71
createdAt: '2022-08-23T19:04:58Z'
number: 71
state: closed
labels: []
author: mokiat
assignees: []
comments: 9
created_at: '2022-08-23T19:04:58Z'
closed_at: '2022-08-24T21:03:20Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/71'
---
# Keep getting Rickrolled

**State**: closed | **Labels**: none
**Author**: mokiat | **Comments**: 9

Hi,

I am trying to generate some AI art with your code but I keep getting broken results and half of them are the Rickroll meme photo.
![rickrolled](https://user-images.githubusercontent.com/7446489/186241968-5014f245-f385-41fc-98a0-6df120e6f52f.png)

Following is the command I used to generate this:
```
python 'scripts/txt2img.py' \
  --ckpt 'sd-v1-3.ckpt' \
  --config "configs/stable-diffusion/v1-inference.yaml" \
  --n_samples 1 \
  --W 256 \
  --H 256 \
  --plms \
  --n_iter 50 \
  --prompt "photo of a cat"
```

I tried the v1.4 model and get similar results. My videocard is an RTX 2080 Super, 8G VRAM, so I can't try any larger resolutions (they just fail with OOM errors).

I've tried simple commands, as in the README of the repository, or alternative variations of the above command and still get the same result.

At this point in time I am starting to worry if I have downloaded a virus, though I checked the sha values...

Any help would be welcome.




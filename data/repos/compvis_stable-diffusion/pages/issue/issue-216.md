---
title: img2img.py generate more similar images?
type: issue
slug: issue-216
createdAt: '2022-09-07T14:40:54Z'
number: 216
state: open
labels: []
author: digitalShaman
assignees: []
comments: 0
created_at: '2022-09-07T14:40:54Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/216'
---
# img2img.py generate more similar images?

**State**: open | **Labels**: none
**Author**: digitalShaman | **Comments**: 0

I love this package and got it working finally after long fiddling.

i managed to feed images and get new ones via sampler.decode as shown in img2img.py.
However, using low values for ddim_steps (i.e. 5 and below), results in distorted images, higher values (i.e. 8 above) create better images with similarity to the input image in terms of composition. However these images are quite different to the input image although the phrase prompt is the same as used to create the input image from scratch via txt2img. i would have expected, because the input fits the text prompt already pretty well, that not much changes are made to the input.

With this output that is very different to the input, it is hard (impossible?) to make animated sequences (i.e. feed a perspective transformed version of the previous output as input for the nex frame).

i tried different values for strength but that did not work out as well.

Any idea how to tell the model to stick more to the provided input other than ddim_steps and strength? 

---
title: Blue or black artifacts in many images
type: issue
slug: issue-384
createdAt: '2022-10-13T21:01:43Z'
number: 384
state: open
labels: []
author: Chryseus
assignees: []
comments: 9
created_at: '2022-10-13T21:01:43Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/384'
---
# Blue or black artifacts in many images

**State**: open | **Labels**: none
**Author**: Chryseus | **Comments**: 9

When generating an image there is a high chance of the appearance of small blue or black blobs, this is mainly noticeable in simpler images such as smooth textures, however it can appear in much more complex images as well, I've noticed this using txt2img, img2img and in-painting.

I have replicated this problem 100% reliably on a number of different local installations and online generators, from other people reporting this issue it appears to effect all operating systems and GPU's, different samplers, steps, CFG, etc have practically no effect on it.

![1](https://user-images.githubusercontent.com/44627250/195708524-5926a8db-b102-4b24-93bf-ed9e72edacf1.jpg)
![2](https://user-images.githubusercontent.com/44627250/195708556-6febbeac-864b-48d6-aef0-ec368b52102b.jpg)
![3](https://user-images.githubusercontent.com/44627250/195708576-9c60f6d5-8096-4d20-bf4f-6f7ecc8deab1.jpg)
![6](https://user-images.githubusercontent.com/44627250/195708614-22ff8460-124e-45af-a1d7-ad6a8d57302e.png)
"A sheet of white paper texture"

![4](https://user-images.githubusercontent.com/44627250/195708661-d97e7c87-095f-48d6-bd99-c01b38e20559.jpg)
Credit: u/mikenew02 - reddit

![4](https://user-images.githubusercontent.com/44627250/195708932-fb865f90-488c-4ffd-8238-786e46c75960.png)
Credit: abesmon - github

![5](https://user-images.githubusercontent.com/44627250/195709050-240b42de-bf73-44bf-920c-afd41357cec1.png)
Credit: hd-x - github

This creates quite a bit of additional work to correct so I'd be very happy if this could be fixed if possible.



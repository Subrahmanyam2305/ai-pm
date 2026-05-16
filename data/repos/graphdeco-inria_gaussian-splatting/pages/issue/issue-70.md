---
title: Best practice on processing my own scenes at resized resolution
type: issue
slug: issue-70
createdAt: '2023-08-01T14:58:25Z'
number: 70
state: closed
labels: []
author: SJoJoK
assignees: []
comments: 2
created_at: '2023-08-01T14:58:25Z'
closed_at: '2023-08-01T15:12:11Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/70'
---
# Best practice on processing my own scenes at resized resolution

**State**: closed | **Labels**: none
**Author**: SJoJoK | **Comments**: 2

Hello,

Thanks for your great work and detailed instructions! I have some confusion when processing my own scenes. My scene consists of 2K images, and I want to optimize the gaussians at 1K resolution.

I used the 
```
python convert.py -s <location> --resize
```
to extract undistorted images and SfM information from input images while resizing the undistorted images.

But I noticed that there is an argument `--resolution` of train.py to change the resolution of the loaded images before training.

So I wonder what is the best practice on processing my own scenes at resized resolution. 
Is it
```
python convert.py -s <location> --resize
python train.py -s <location> -i images_2
```
or
```
python convert.py -s <location> 
python train.py -s <location> -r 2
```
or
```
# ...Resize the images first
python convert.py -s <location of resized images> # Run the COLMAP on 1K images
python train.py -s <location of resized images>
```
?
Thanks for any help and advise.

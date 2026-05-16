---
title: Issue with convert.py No good initial image pair found
type: issue
slug: issue-1172
createdAt: '2025-02-24T22:31:23Z'
number: 1172
state: closed
labels: []
author: ali-john
assignees: []
comments: 3
created_at: '2025-02-24T22:31:23Z'
closed_at: '2025-03-03T20:23:13Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1172'
---
# Issue with convert.py No good initial image pair found

**State**: closed | **Labels**: none
**Author**: ali-john | **Comments**: 3

Hey,
I am trying to train a gaussian splattin model on a multi-camera dataset, [ActorHq](https://actors-hq.com/#dataset). 
For now, I am training only the first frame from the dataset. I extracted the first frame from all cameras in a seperate directory and now my /input directory has following structure:
path to input dir /input:
       cam00000001_rgb0000001.jpg
       cam00000002_rgb0000001.jpg
       cam00000003_rgb0000001.jpg
       ...........
       cam00000160_rgb0000001.jpg
I resized all images to 980*545.  Now I want to run convert.py script on the images to obtain sparse folder. But when I run the convert.py script, I get the following output:
incremental_pipeline.cc:286] => No good initial image pair found.
I0224 20:18:24.535766   202 timer.cc:91] Elapsed time: 0.008 [minutes]
I0224 20:18:24.546402   204 misc.cc:44] 
Reading reconstruction

I0224 20:18:24.547930   204 image.cc:347] => Reconstruction with 2 images and 49 points
I0224 20:18:24.548318   204 misc.cc:44] 

Image undistortion

I0224 20:18:24.550539   204 undistortion.cc:215] Undistorting image [1/2]
I0224 20:18:24.608731   204 undistortion.cc:215] Undistorting image [2/2]

In my /images folder, I only have 2 images. What am I doing  wrong here? 

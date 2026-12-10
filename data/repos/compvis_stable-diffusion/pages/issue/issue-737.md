---
title: 'Using GPU, but CPU is maxed out too...'
type: issue
slug: issue-737
createdAt: '2023-05-27T13:36:49Z'
number: 737
state: closed
labels: []
author: pdavis68
assignees: []
comments: 0
created_at: '2023-05-27T13:36:49Z'
closed_at: '2023-05-27T13:44:10Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/737'
---
# Using GPU, but CPU is maxed out too...

**State**: closed | **Labels**: none
**Author**: pdavis68 | **Comments**: 0

When I'm running txt2img or img2img, python.exe is pegged at 12% (I have 8 logical processors, so that's 1 LP pegged). I can see that my GPU is being used as well. The GPU memory usage goes up and the CUDA graph shows high utilization. 

But I'm concerned that the CPU is being a bottleneck. I've done a few things that I expected to provide performance boosts  (using RTX 3050), but it seems a good bit lower than some of the charts I've seen online.  Like this graph from Tom's Hardware: https://cdn.mos.cms.futurecdn.net/iURJZGwQMZnVBqnocbkqPa-970-80.png . It shows almost 5 iterations per second for 512x512 for a 3050 but I get about half that.

For performance boosts, for example, adding xformers did nothing for performance. A few articles (e.g. https://www.techspot.com/downloads/drivers/essentials/nvidia-geforce/) have suggested that the latest Game Ready drivers (532.03) released a few days ago, could provide up to a 2x boost in performance and yet I saw no performance boost at all after installing it. 

My CPU is an i7-3770 CPU @ 3.40GHz. 32GB of RAM.

I just want to make sure I'm eeking out all the performance that I can for what I've got.

Thanks

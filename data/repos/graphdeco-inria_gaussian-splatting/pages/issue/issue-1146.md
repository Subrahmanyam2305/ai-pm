---
title: Issues with Training Gaussian Splatting on Higher Resolution Images
type: issue
slug: issue-1146
createdAt: '2025-01-29T12:01:13Z'
number: 1146
state: open
labels: []
author: rab306
assignees: []
comments: 5
created_at: '2025-01-29T12:01:13Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1146'
---
# Issues with Training Gaussian Splatting on Higher Resolution Images

**State**: open | **Labels**: none
**Author**: rab306 | **Comments**: 5

Hi,
I've been training the Gaussian Splatting model on drone images for the past few weeks, initially downsampling them to a resolution of (1024x683). Recently, I attempted to increase the resolution to (2048x1365), but I’m encountering an issue where the results for the higher resolution images are consistently worse than the ones from the lower resolution.
To avoid running out of memory, I’m loading the higher resolution images in batches, and I also tested this batch approach with the lower resolution images, where I got similar results to the original training script. So, I don’t believe there’s an issue with the batch loading process itself.
I’ve tried various fine-tuning approaches, but I haven’t been able to recognize any consistent pattern. For example, using the default values gave me the worst results, while reducing some learning rates (such as the initial and final position learning rates) produced better results. However, further reducing these rates made the results worse again. Additionally, reducing the densification interval to 75 didn’t help either and actually worsened the results compared to using the default interval of 100.

Is there a specific approach I should follow when training on higher resolution images (anything above 1600x1000)? I’d really appreciate any advice or recommendations on how to improve the performance for high-res images.

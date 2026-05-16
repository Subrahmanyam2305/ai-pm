---
title: How to reduce batch_size for large dataset
type: issue
slug: issue-117
createdAt: '2023-08-24T05:08:49Z'
number: 117
state: closed
labels: []
author: HungNgoCT
assignees: []
comments: 5
created_at: '2023-08-24T05:08:49Z'
closed_at: '2023-09-12T16:09:00Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/117'
---
# How to reduce batch_size for large dataset

**State**: closed | **Labels**: none
**Author**: HungNgoCT | **Comments**: 5

Hi,

Thank you for your so wonderful work.

I used the codebase, and 2000 images for training. Then, I got an out of vRAM memory (OOM). If I down sampling to the size of images to 640, don't have problem with OOM. But in fact, the down sampling cannot solve problem in general case, and I also would like to use 1.600 resolution as default value in the code.

Can any body help me on how reduce the batch_size so that I can solve OOM?

Thank you in advance for your help

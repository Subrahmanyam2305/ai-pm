---
title: How to target second image in batch?
type: issue
slug: issue-157
createdAt: '2022-09-01T12:00:02Z'
number: 157
state: open
labels: []
author: Baaleos
assignees: []
comments: 1
created_at: '2022-09-01T12:00:02Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/157'
---
# How to target second image in batch?

**State**: open | **Labels**: none
**Author**: Baaleos | **Comments**: 1

Use case- I generate 2 images, they both apparently use the same seed (or do they?)- so I can reproduce them at will. I am then able to take the prompt and the seed and feed it into txt2imghd (I realise this is another repo)
this then produces a more detailed / evolved version of the first image that came out of the batch of 2.

is there any way to target the second image specifically? 
this also applies if I wanted to generate a single image in the normal txt2img script- how would I target the second image out of a batch to reproduce it without having to do the 2 together?

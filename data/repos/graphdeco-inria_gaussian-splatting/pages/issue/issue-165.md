---
title: Training on multiple GPUs
type: issue
slug: issue-165
createdAt: '2023-09-05T17:47:56Z'
number: 165
state: closed
labels: []
author: AdityaDhaulakhandi
assignees: []
comments: 2
created_at: '2023-09-05T17:47:56Z'
closed_at: '2023-09-07T07:53:34Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/165'
---
# Training on multiple GPUs

**State**: closed | **Labels**: none
**Author**: AdityaDhaulakhandi | **Comments**: 2

Hey, Im trying to train the model on multiple GPUs because I have 12 GB GPU, I tried: 
`CUDA_VISIBLE_DEVICES=0,1 python train.py -s <location>`
but this runs on the first mentioned GPU only, can anyone help me with this? Thanks!

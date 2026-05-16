---
title: Training on multiple GPUs
type: issue
tags:
  - issue
---
# Training on multiple GPUs

**State**: closed | **Labels**: none
**Author**: AdityaDhaulakhandi | **Comments**: 2

Hey, Im trying to train the model on multiple GPUs because I have 12 GB GPU, I tried: 
`CUDA_VISIBLE_DEVICES=0,1 python train.py -s <location>`
but this runs on the first mentioned GPU only, can anyone help me with this? Thanks!

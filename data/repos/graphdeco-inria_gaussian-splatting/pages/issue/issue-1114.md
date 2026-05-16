---
title: Weird render outcomes but with no errors
type: issue
slug: issue-1114
createdAt: '2024-12-17T10:03:20Z'
number: 1114
state: open
labels: []
author: hhr346
assignees: []
comments: 3
created_at: '2024-12-17T10:03:20Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1114'
---
# Weird render outcomes but with no errors

**State**: open | **Labels**: none
**Author**: hhr346 | **Comments**: 3

I followed all the instructions from the repo, and the procedures all seem fine with no errors. But the render outcomes seem weird.
Below is my process of training and rendering. The training loss is around 0.04.
![image](https://github.com/user-attachments/assets/aad62a82-0ac0-4743-81b6-d2bb2d50cb64)
![image](https://github.com/user-attachments/assets/05456a49-80ee-47a7-9089-5aaf67921d00)

Then the comparison of gt and render directory:
![image](https://github.com/user-attachments/assets/380e1c8d-50d8-4c55-a17c-90fe27e26cfe)
![image](https://github.com/user-attachments/assets/0fe986e3-b793-46fc-bfac-e55e827f3447)

The nvcc –version is
nvcc: NVIDIA (R) Cuda compiler driver
Copyright (c) 2005-2021 NVIDIA Corporation
Built on Fri_Dec_17_18:16:03_PST_2021
Cuda compilation tools, release 11.6, V11.6.55
Build cuda_11.6.r11.6/compiler.30794723_0

torch version is:
torch                       1.12.1+cu116
torchaudio                  0.12.1
torchvision                 0.13.1

Is it normal and did I do anything wrong?

---
title: Generating many images create many near duplicate images
type: issue
tags:
  - issue
---
# Generating many images create many near duplicate images

**State**: closed | **Labels**: none
**Author**: sarmientoj24 | **Comments**: 1

I am using `k_euler_ancestral` with this pseudocode as a change to get a workaround for increasing the variety of images.
It does seem as if they have many near-similar images with very small variations in them

![image](https://user-images.githubusercontent.com/8830319/189333821-e381a359-6d21-4a5a-9109-91eda9377828.png)

```
batch_size = 3 # number of images it can generate at a time

for i in iter:
   seed = seed + 10
   seed_everything(seed)
   
   start_code = torch.random(start code...)

   for sample in data:
       generate(start_code ...)
```

Any insights on how to increase variations?

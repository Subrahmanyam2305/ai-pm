---
title: render.py runs without error but generates no test images
type: issue
slug: issue-1197
createdAt: '2025-03-24T21:32:27Z'
number: 1197
state: closed
labels: []
author: Slian22
assignees: []
comments: 3
created_at: '2025-03-24T21:32:27Z'
closed_at: '2025-03-30T11:20:19Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1197'
---
# render.py runs without error but generates no test images

**State**: closed | **Labels**: none
**Author**: Slian22 | **Comments**: 3

<img width="254" alt="Image" src="https://github.com/user-attachments/assets/740b0d12-e7f9-4a2c-9bdc-500481b62120" />

When I run `render.py` to render images for a trained scene (e.g., `bicycle`), the script executes **without any error** and creates the expected output folder structure, including:
output/bicycle/
├── test/
│   └── ours_100000/
│       ├── gt/
│       └── renders/
├── train/
│   └── ours_100000/
│       └── gt/
However, as shown in the attached screenshot, **the `test/gt` and `test/renders` folders remain completely empty**, while the `train/gt` folder has all the expected `.png` images.
Additional Info

- Scene: `bicycle`
- Train command:
  ```bash
  python train.py -s data/mipnerf360/bonsai -m output/bonsai --iteration 100000
- Render command:  
  ```bash
  python render.py -m output/bicycle --iteration 100000

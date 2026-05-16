---
title: render.py runs without error but generates no test images
type: issue
tags:
  - issue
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

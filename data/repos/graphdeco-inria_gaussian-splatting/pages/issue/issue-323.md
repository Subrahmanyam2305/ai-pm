---
title: Feature Extraction failing on Windows 11
type: issue
slug: issue-323
createdAt: '2023-10-16T01:11:16Z'
number: 323
state: closed
labels: []
author: bunnitech
assignees: []
comments: 8
created_at: '2023-10-16T01:11:16Z'
closed_at: '2023-10-17T05:05:22Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/323'
---
# Feature Extraction failing on Windows 11

**State**: closed | **Labels**: none
**Author**: bunnitech | **Comments**: 8

environment
```
Windows 11 22H2 22621.2361
conda 23.1.0
python 3.7.13
nvcc 11.7.r11.7
imagemagick 7.1.1-20 Q16-HDRI x64 98bb1d4:20231008
colmap 3.8 cuda
ffmpeg 4.2.3
conda environment within powershell  5.1.22621.1778
```

output
```
(gaussian_splatting) PS C:\Applications\gaussian-splatting> python .\convert.py --source_path C:\Applications\gaussian-splatting\data\video_dump_02_clean
[option_manager.cc:815] Check failed: ExistsDir(*image_path)
ERROR: Invalid options provided.
ERROR:root:Feature extraction failed with code 1. Exiting.
```

The folder structure of <source>\distorted and the sparse subfolder are created but neither contains data files. Removing this folder and rerunning repeats the behavior. Running again produces the same output. Other paths and different datasets produce the same result.

All prerequisite applications were tested in this environment and are otherwise working and in the path, I also manually specified the path to no avail.

Any ideas?

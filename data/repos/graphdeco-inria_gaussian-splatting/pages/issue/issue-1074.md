---
title: Questions on Train/Test Separation and Data Contamination in 3DGS
type: issue
slug: issue-1074
createdAt: '2024-11-18T15:19:34Z'
number: 1074
state: open
labels: []
author: reagan99
assignees: []
comments: 1
created_at: '2024-11-18T15:19:34Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1074'
---
# Questions on Train/Test Separation and Data Contamination in 3DGS

**State**: open | **Labels**: none
**Author**: reagan99 | **Comments**: 1

In novel view synthesis like 3DGS, novel views do not have direct benchmarks for comparison. To evaluate accuracy, test views are typically separated from the original set for training and evaluation. However, 3DGS separates train and test data only at the image level, while the initial point cloud (feature points) is still generated using all image data. This approach may lead to potential data contamination between the train and test sets. To minimize such data contamination and align the methodology with other established novel view synthesis approaches, I designed the following experiment.

**Experiment Setup**
Dataset: INVR test sequence:  VRroom1D (train: 26 views, test: 4 views)
Test views: v07, v11, v20, v24

**Baseline experiment (10 runs):**
  Designate test views and perform evaluation.
  Record the average test PSNR, SSIM, and LPIPS.

**Test data exclusion after COLMAP:**
  Extract feature points using all 30 cameras.
  Remove points corresponding to the test views from points3D, retaining only points satisfying COLMAP's minimum condition (detected by at least two cameras).
  All 26 images are used for training.
  Render test views based on the updated images file.
  Train the model and repeat the experiment 10 times, recording the average test PSNR, SSIM, and LPIPS.

**Results**

**Baseline approach:**
PSNR: 26.58
SSIM: 0.9075
LPIPS: 0.1816
feature point: 8048

**Test view exclusion:**
PSNR: 26.40
SSIM: 0.9068
LPIPS: 0.1829
feature point: 7765

**Analysis**
As shown in the results, a noticeable difference was observed. This results in lower PSNR due to reduced information(point cloud), but I think this represents a reasonably convincing train/test split. However, it still has limitations in completely excluding test views during the early stages of the pipeline. Nevertheless, using the test view coordinates for rendering is unavoidable and aligns with methodologies seen in prior studies, such as MIV-DSDE, suggesting that this is unlikely to pose significant issues.
Furthermore, in sparse datasets, excluding even a few test views can result in a substantial loss of points, which may lead to more pronounced reductions in visual quality.

**Questions**
What is your perspective on the potential issue of data leakage between train and test sets in 3DGS and similar novel view synthesis techniques?
Do you have any recommendations or insights on how to achieve complete train/test separation at the COLMAP stage?

Thank you for your time and consideration. I look forward to your feedback.

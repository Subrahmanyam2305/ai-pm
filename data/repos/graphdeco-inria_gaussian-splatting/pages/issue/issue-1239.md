---
title: Potential discrepancy in LPIPS computation
type: issue
slug: issue-1239
createdAt: '2025-05-30T00:43:37Z'
number: 1239
state: open
labels: []
author: Jaswar
assignees: []
comments: 0
created_at: '2025-05-30T00:43:37Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1239'
---
# Potential discrepancy in LPIPS computation

**State**: open | **Labels**: none
**Author**: Jaswar | **Comments**: 0

Hi,

Thanks a lot for sharing this amazing work! I wanted to ask about a potential discrepancy in LPIPS calculation.

### Description

In `lpipsPyTorch` the following mean and standard deviation is used for image normalization:

[https://github.com/graphdeco-inria/gaussian-splatting/blob/54c035f7834b564019656c3e3fcc3646292f727d/lpipsPyTorch/modules/networks.py#L41-L44](https://github.com/graphdeco-inria/gaussian-splatting/blob/54c035f7834b564019656c3e3fcc3646292f727d/lpipsPyTorch/modules/networks.py#L41-L44)

This mean and standard deviation typically corresponds to z-score normalization when the input is in the range `[-1, 1]` (see for example [this](https://github.com/richzhang/PerceptualSimilarity) other repo implementing LPIPS computation). However, before the z-score normalization, the images are normalized to the `[0, 1]` range during data loading here:

[https://github.com/graphdeco-inria/gaussian-splatting/blob/54c035f7834b564019656c3e3fcc3646292f727d/metrics.py#L24-L34](https://github.com/graphdeco-inria/gaussian-splatting/blob/54c035f7834b564019656c3e3fcc3646292f727d/metrics.py#L24-L34)

As per the official PyTorch `.to_tensor()` [documentation](https://docs.pytorch.org/vision/main/generated/torchvision.transforms.ToTensor.html#torchvision.transforms.ToTensor). 

The `torchvision` models also expect the input to first be normalized to the `[0, 1]` range and then the `[0, 1]` means and standard deviations to be used ([source](https://docs.pytorch.org/vision/main/models/generated/torchvision.models.vgg16.html)).

### Results

From what I observed, changing the normalization to `[-1, 1]` tends to cause the LPIPS to go up. This would suggest that using the `[0, 1]` normalization causes underestimated (better) values to be reported.

This is not a problem if we compare different 3DGS methods, but might become an issue if we compare 3DGS to NeRF-based methods. For example, NeRF-studio relies on `torchmetrics.image.lpip.LearnedPerceptualImagePatchSimilarity` with normalization to `[-1, 1]` turned on. See [here](https://github.com/nerfstudio-project/nerfstudio/blob/2adcc380c6c846fe032b1fe55ad2c960e170a215/nerfstudio/models/instant_ngp.py#L147) or [here](https://github.com/nerfstudio-project/nerfstudio/blob/2adcc380c6c846fe032b1fe55ad2c960e170a215/nerfstudio/models/vanilla_nerf.py#L124) for examples. The same `[-1, 1]` normalization is also used in non-NeRF approaches like [KPlanes](https://github.com/sarafridov/K-Planes/blob/b4cea7212cd5cf2d33889d9b6795873d1e0cd919/plenoxels/ops/image/metrics.py#L132).

To give a concrete example, I believe recently-proposed [DeGauss](https://arxiv.org/abs/2503.13176) might be suffering from this discrepancy. In Table 2, the authors compare their model to others on the dynamic Neu3D dataset. As we can see, KPlanes (non-3DGS method) performs the best on average on both PSNR and SSIM. However, mean LPIPS is consistently better for all GS-based methods (SWinGS, 4DGS, and DeGauss). Naturally, LPIPS was built to measure other qualities than PSNR and SSIM, but this difference is interesting in light of the potential normalization discrepancy. 

I have also replicated this behavior in my own experiments. LPIPS increased when normalizing inputs to `[-1, 1]`. However, I can't share the exact results yet due to a double-blind review process.

### Mentions by others

If this is indeed a discrepancy/issue I might not be the first to discover it. With some digging, I found [this paper](https://arxiv.org/abs/2404.06109) that briefly mentions the following:

> _A note about LPIPS._ Investigating the 3DGS and Mip-Splatting baselines, we discovered a discrepancy in the way LPIPS is calculated in both public codebases, which resulted in under-estimated values being reported in the original papers. This was confirmed in private correspondence with the authors. In order to simplify comparisons with future works that don’t rely on these code-bases, and might be unaware of this issue, we report correct LPIPS values here, and refer the reader to the supplementary document for values compatible with those shown in the tables of [9, 29]. 

It doesn't seem that the authors specify which _discrepancy_ was discovered, but the behaviour is similar to what I was able to observe (original values being underestimated). 

### Final note

I do not know for sure if this is indeed a problem, so please feel free to just correct me if my understanding is wrong. 

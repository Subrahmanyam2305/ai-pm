---
title: Error when trying to create a tensor with data pointer.
type: issue
slug: issue-417
createdAt: '2023-11-01T14:37:05Z'
number: 417
state: closed
labels: []
author: wangyuyy
assignees: []
comments: 0
created_at: '2023-11-01T14:37:05Z'
closed_at: '2023-11-01T15:01:32Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/417'
---
# Error when trying to create a tensor with data pointer.

**State**: closed | **Labels**: none
**Author**: wangyuyy | **Comments**: 0

I tried to extract n_contrib from pointer of imageState to create a tensor with torch::from_blob.
I followed the step of the definition of imageBuffer and imgState. The codes are as followed:
```python
rendered = CudaRasterizer::Rasterizer::forward(
......

char* imageBuffer = reinterpret_cast<char*>(imgBuffer.contiguous().data_ptr());
CudaRasterizer::ImageState imgState = CudaRasterizer::ImageState::fromChunk(imageBuffer, H * W);
torch::Tensor n_contrib = torch::from_blob(
  	imgState.n_contrib,
	{H, W},
	torch::dtype(torch::kInt32)
  ).clone();

return ........
```
The codes are put in `rasterize_points.cu`  line 131, right after the `rendered = CudaRasterizer::Rasterizer::forward( ...` is processed.
However, it reported an error:
```shell
 22238 segmentation fault (core dumped) 
```
when running `torch::from_blob`. (I set the breakpoint to locate the error)
I checked the values in imgState, they were all correct as they were defined in `CudaRasterizer::Rasterizer::forward` function. So I wonder how to correctly generate a tensor with `torch::from_blob` with `imgState.n_contrib`.


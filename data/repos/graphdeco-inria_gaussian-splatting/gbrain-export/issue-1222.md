---
title: Rasterizer in VIEWER
type: issue
tags:
  - issue
---
# Rasterizer in VIEWER

**State**: open | **Labels**: none
**Author**: LarkLeeOnePiece | **Comments**: 0

Can somebody tell me where I can find the implementation of the Rasterizer in the viewer, which can support the box boundary input?
The function in the viewer is in **SIBR_viewers\src\projects\gaussianviewer\renderer\GaussianView.cpp**, but I cannot find the implementation for this **CudaRasterizer::Rasterizer::forward**.

		// Rasterize
		int* rects = _fastCulling ? rect_cuda : nullptr;
		float* boxmin = _cropping ? (float*)&_boxmin : nullptr;
		float* boxmax = _cropping ? (float*)&_boxmax : nullptr;
		CudaRasterizer::Rasterizer::forward(
			geomBufferFunc,
			binningBufferFunc,
			imgBufferFunc,
			count, _sh_degree, 16,
			background_cuda,
			_resolution.x(), _resolution.y(),
			pos_cuda,
			shs_cuda,
			nullptr,
			opacity_cuda,
			scale_cuda,
			_scalingModifier,
			rot_cuda,
			nullptr,
			view_cuda,
			proj_cuda,
			cam_pos_cuda,
			tan_fovx,
			tan_fovy,
			false,
			image_cuda,
			nullptr,
			rects,
			boxmin,
			boxmax
		);

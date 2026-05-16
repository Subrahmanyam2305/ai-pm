---
title: garbage code in in_frustum() ?
type: issue
tags:
  - issue
---
# garbage code in in_frustum() ?

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 1

__forceinline__ __device__ bool in_frustum(int idx,      //John: per-thread, per-gauss-point
	const float* orig_points,
	const float* viewmatrix,
	const float* projmatrix,
	bool prefiltered,
	float3& p_view)
{
	float3 p_orig = { orig_points[3 * idx], orig_points[3 * idx + 1], orig_points[3 * idx + 2] };

	// Bring points to screen space
	float4 p_hom = transformPoint4x4(p_orig, projmatrix);                    //here: garbage?
	float p_w = 1.0f / (p_hom.w + 0.0000001f);                                      //here: garbage?
	float3 p_proj = { p_hom.x * p_w, p_hom.y * p_w, p_hom.z * p_w };   //here: garbage?
	p_view = transformPoint4x3(p_orig, viewmatrix);

	if (p_view.z <= 0.2f)// || ((p_proj.x < -1.3 || p_proj.x > 1.3 || p_proj.y < -1.3 || p_proj.y > 1.3)))
	{
		if (prefiltered)
		{
			printf("Point is filtered although prefiltered is set. This shouldn't happen!");
			__trap();
		}
		return false;
	}
	return true;
}

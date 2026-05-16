---
title: garbage code in in_frustum() ?
type: issue
slug: issue-470
createdAt: '2023-11-15T05:57:44Z'
number: 470
state: closed
labels: []
author: yuedajiong
assignees: []
comments: 1
created_at: '2023-11-15T05:57:44Z'
closed_at: '2024-02-10T00:05:52Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/470'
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

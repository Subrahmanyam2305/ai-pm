---
title: The problem of the boxMinMax function
type: issue
slug: issue-547
createdAt: '2023-12-13T11:55:16Z'
number: 547
state: closed
labels: []
author: SCUTykLin
assignees: []
comments: 1
created_at: '2023-12-13T11:55:16Z'
closed_at: '2024-02-09T23:38:04Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/547'
---
# The problem of the boxMinMax function

**State**: closed | **Labels**: none
**Author**: SCUTykLin | **Comments**: 1

I read the boxMinMax function in simple_knn.cu. And I think there are some problem in the code:
`	for (int off = BOX_SIZE / 2; off >= 1; off /= 2)
	{
		if (threadIdx.x < 2 * off)
			redResult[threadIdx.x] = me;

		__syncthreads();
		if (threadIdx.x < off)
		{
			MinMax other = redResult[threadIdx.x + off];
			me.minn.x = min(me.minn.x, other.minn.x);
			me.minn.y = min(me.minn.y, other.minn.y);
			me.minn.z = min(me.minn.z, other.minn.z);
			me.maxx.x = max(me.maxx.x, other.maxx.x);
			me.maxx.y = max(me.maxx.y, other.maxx.y);
			me.maxx.z = max(me.maxx.z, other.maxx.z);
		}
		__syncthreads();
	}`

When the P can not divisible by BOX_SIZE，the number of the valid elements in the last block might not be BOX_SIZE. 
`MinMax other = redResult[threadIdx.x + off];`
redResult[threadIdx.x + off] is invalid.

Is that right?

---
title: About the rendering a point with large alpha
type: issue
slug: issue-466
createdAt: '2023-11-13T12:27:27Z'
number: 466
state: closed
labels: []
author: YutingXiao
assignees: []
comments: 3
created_at: '2023-11-13T12:27:27Z'
closed_at: '2023-11-15T15:11:57Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/466'
---
# About the rendering a point with large alpha

**State**: closed | **Labels**: none
**Author**: YutingXiao | **Comments**: 3

Hi, thanks for this excellent work. I feel very strange about this cuda code in forward.cu(line 343):

			float alpha = min(0.99f, con_o.w * exp(power));
			if (alpha < 1.0f / 255.0f)
				continue;
			float test_T = T * (1 - alpha);
			if (test_T < 0.0001f)
			{
				done = true;
				continue;
			}

			// Eq. (3) from 3D Gaussian splatting paper.
			for (int ch = 0; ch < CHANNELS; ch++)
				C[ch] += features[collected_id[j] * CHANNELS + ch] * alpha * T;

			T = test_T;

			// Keep track of last range entry to update this
			// pixel.
			last_contributor = contributor;

What if I have a point list with alpha[0.05, 0.05, 0.05, 0.9999]. The last point has a very alpha value. I think the last point should be rendered, but in this code, it would get a very small "test_T"(0.95*0.95*0.95*0.0001<0.0001) and the for loop is stopped (done=True) here. Specifically, If a point has a very large alpha value in a point list of a pixel, the rendering processing would be stopped here with this large alpha value point ignored. But I think this point still need to be rendered.

Can you explain why? 


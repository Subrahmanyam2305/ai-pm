---
title: >-
  Question about Gaussian normalization in the paper and alpha blending
  implementation in the code
type: issue
slug: issue-294
createdAt: '2023-10-09T14:49:16Z'
number: 294
state: open
labels: []
author: KaziiBotashev
assignees: []
comments: 15
created_at: '2023-10-09T14:49:16Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/294'
---
# Question about Gaussian normalization in the paper and alpha blending implementation in the code

**State**: open | **Labels**: none
**Author**: KaziiBotashev | **Comments**: 15

Dear authors, thank you for this outstanding work.

I have some questions related to the alpha blending implementation in the code. 

In the lines 336-359 of forward.cu , we do alpha blending with the following procedure: 

		
```
float4 con_o = collected_conic_opacity[j];
float power = -0.5f * (con_o.x * d.x * d.x + con_o.z * d.y * d.y) - con_o.y * d.x * d.y;
if (power > 0.0f)
continue;

// Eq. (2) from 3D Gaussian splatting paper.
// Obtain alpha by multiplying with Gaussian opacity
// and its exponential falloff from mean.
// Avoid numerical instabilities (see paper appendix). 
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
```


Following EWA splatting paper the final C[ch] is equivalent to this (ommiting low-pass filter): 
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/32374177/8940144c-a8c1-4363-9b9e-5006669a1551)
with following: 
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/32374177/c3385820-3170-4c14-8293-19fa369ffc2a)
and following:
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/32374177/9c14c0b6-e230-4ff6-b9fb-86f4b19e68c1)


It seems to me that in order to compute the final color value, we also need to multiply it with the normalization factor, which is the multiplication of the determinants of the Jacobian, camera rotation (the rotation one is identity because of orthonormality), and the square root of the covariance matrix  ![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/32374177/3de71171-1b85-47a2-aa39-e03c2fe94718). If I do this, I will get just the square root of the Vk (world reference frame) matrix.

However, in the code, I can't find any of these determinants or related multiplications either in forward or backward processes, we only use exponential part without normalization and it confuses me a lot. Jacobian is not a constant value; it actually depends on the positions (3D means) of our gaussians, so we can't just simply omit it as well as det(Vk), which is our direct optimization parameter.

I would be very grateful if you could clarify either where we do that part or why we don't need to do it.

Thank you in advance!




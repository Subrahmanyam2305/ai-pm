---
title: Question about obtaining exponential falloff multiplied to alpha
type: issue
slug: issue-879
createdAt: '2024-07-09T03:38:18Z'
number: 879
state: closed
labels: []
author: cmh1027
assignees: []
comments: 1
created_at: '2024-07-09T03:38:18Z'
closed_at: '2024-07-09T03:57:59Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/879'
---
# Question about obtaining exponential falloff multiplied to alpha

**State**: closed | **Labels**: none
**Author**: cmh1027 | **Comments**: 1

```
// Resample using conic matrix (cf. "Surface 
// Splatting" by Zwicker et al., 2001)
float2 xy = collected_xy[j];
float2 d = { xy.x - pixf.x, xy.y - pixf.y };
float4 con_o = collected_conic_opacity[j];
float power = -0.5f * (con_o.x * d.x * d.x + con_o.z * d.y * d.y) - con_o.y * d.x * d.y;
if (power > 0.0f)
	continue;
```

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/22341329/0c017878-1014-4a73-965c-007df15a5d68)
The code to obtain exponential falloff is somewhat confusing compared to the paper. It seems that d.x and d.y corresponds to (x-μx) and (y-μy). Then what do con_o.x and con_o.z, and following con_o.y * d.x * d.y stand for?
